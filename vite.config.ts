import { existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import { offlineManifest } from './build/offline-manifest';

const root = import.meta.dirname;
// '/' locally, '/ideas/' on GitHub Pages (set by the deploy workflow).
const base = process.env.BASE_PATH ?? '/';

// Every apps/<id>/index.html is a page of the multi-page build.
const appsDir = resolve(root, 'apps');
const appIds = existsSync(appsDir)
  ? readdirSync(appsDir, { withFileTypes: true })
      .filter((d) => d.isDirectory() && existsSync(resolve(appsDir, d.name, 'index.html')))
      .map((d) => d.name)
  : [];

export default defineConfig({
  base,
  plugins: [
    react(),
    offlineManifest(root, base),
    VitePWA({
      strategies: 'injectManifest',
      srcDir: '.',
      filename: 'sw.ts',
      registerType: 'prompt',
      injectRegister: false,
      manifest: {
        name: 'ideas',
        short_name: 'ideas',
        description: 'A playground of small experimental ideas that work offline.',
        start_url: '.',
        scope: '.',
        display: 'standalone',
        background_color: '#101418',
        theme_color: '#101418',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          { src: 'icons/icon.svg', sizes: 'any', type: 'image/svg+xml' },
        ],
      },
      injectManifest: {
        // Only the hub shell entry points; the service worker adds the hub's
        // chunks from offline-manifest.json. Apps are cached on demand.
        globPatterns: ['index.html', 'offline-manifest.json', 'icons/*.{png,svg}'],
      },
      devOptions: { enabled: false },
    }),
  ],
  build: {
    rolldownOptions: {
      input: {
        hub: resolve(root, 'index.html'),
        ...Object.fromEntries(appIds.map((id) => [`app-${id}`, resolve(appsDir, id, 'index.html')])),
      },
    },
  },
});
