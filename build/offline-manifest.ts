import { createHash } from 'node:crypto';
import { relative, resolve } from 'node:path';
import type { Plugin } from 'vite';

/** One entry of offline-manifest.json: every URL a page needs, relative to the site base. */
export interface OfflineEntry {
  hash: string;
  files: string[];
}

export interface OfflineManifest {
  hub: OfflineEntry;
  apps: Record<string, OfflineEntry>;
}

interface ChunkLike {
  type: 'chunk';
  fileName: string;
  imports: string[];
  dynamicImports: string[];
  facadeModuleId: string | null;
  isEntry: boolean;
  viteMetadata?: { importedCss: Set<string>; importedAssets: Set<string> };
}

/**
 * Writes dist/offline-manifest.json, listing for the hub and for each app every
 * built file it needs. The hub uses it to download single apps for offline use,
 * and the service worker uses the hub entry as its shell.
 */
export function offlineManifest(root: string, base: string): Plugin {
  return {
    name: 'ideas:offline-manifest',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const chunks = new Map<string, ChunkLike>();
      for (const item of Object.values(bundle)) {
        if (item.type === 'chunk') chunks.set(item.fileName, item as unknown as ChunkLike);
      }

      const collect = (htmlFile: string): string[] => {
        const files = new Set<string>([htmlFile]);
        const htmlPath = resolve(root, htmlFile);
        const stack = [...chunks.values()]
          .filter((c) => c.isEntry && c.facadeModuleId && resolve(c.facadeModuleId) === htmlPath)
          .map((c) => c.fileName);

        // Files referenced from the emitted HTML (scripts, styles, preloads, icons).
        const html = bundle[htmlFile];
        if (html?.type === 'asset') {
          const source = String(html.source);
          for (const m of source.matchAll(/(?:src|href)="([^"]+)"/g)) {
            const url = m[1];
            if (!url.startsWith(base)) continue;
            const file = url.slice(base.length);
            if (bundle[file]) {
              files.add(file);
              if (chunks.has(file)) stack.push(file);
            }
          }
        }

        // Walk static and dynamic imports, with their CSS and assets.
        const seen = new Set<string>();
        while (stack.length) {
          const name = stack.pop()!;
          if (seen.has(name)) continue;
          seen.add(name);
          const chunk = chunks.get(name);
          if (!chunk) continue;
          files.add(name);
          chunk.viteMetadata?.importedCss.forEach((f) => files.add(f));
          chunk.viteMetadata?.importedAssets.forEach((f) => files.add(f));
          stack.push(...chunk.imports, ...chunk.dynamicImports);
        }
        return [...files].sort();
      };

      const entry = (htmlFile: string): OfflineEntry => {
        const files = collect(htmlFile);
        const hash = createHash('sha256').update(files.join('\n')).digest('hex').slice(0, 16);
        return { hash, files };
      };

      const manifest: OfflineManifest = { hub: entry('index.html'), apps: {} };
      for (const fileName of Object.keys(bundle).sort()) {
        const m = /^apps\/([^/]+)\/index\.html$/.exec(fileName);
        if (m) manifest.apps[m[1]] = entry(fileName);
      }

      this.emitFile({
        type: 'asset',
        fileName: 'offline-manifest.json',
        source: JSON.stringify(manifest, null, 2),
      });
      this.info(`offline manifest: hub + ${Object.keys(manifest.apps).length} app(s) (${relative(root, 'offline-manifest.json')})`);
    },
  };
}
