// Checks that every apps/<id>/ folder has the required files and a matching meta id.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const required = ['index.html', 'main.tsx', 'App.tsx', 'meta.ts', 'icon.svg'];
const appsDir = 'apps';
let errors = 0;

const ids = existsSync(appsDir)
  ? readdirSync(appsDir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)
  : [];

for (const id of ids) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) {
    console.error(`apps/${id}: id must be lowercase letters, digits and hyphens`);
    errors++;
  }
  for (const file of required) {
    if (!existsSync(join(appsDir, id, file))) {
      console.error(`apps/${id}: missing ${file}`);
      errors++;
    }
  }
  const metaPath = join(appsDir, id, 'meta.ts');
  if (existsSync(metaPath)) {
    const meta = readFileSync(metaPath, 'utf8');
    if (!new RegExp(`id:\\s*['"]${id}['"]`).test(meta)) {
      console.error(`apps/${id}: meta.ts id must be '${id}'`);
      errors++;
    }
  }
}

if (errors) process.exit(1);
console.log(`${ids.length} app(s) OK`);
