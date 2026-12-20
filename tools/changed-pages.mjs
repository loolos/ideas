// Prints which pages `check:mobile` needs to check for the changes between two git
// revisions, as arguments for it: `hub` plus the ids of the apps that changed, or
// nothing (meaning every page) when a change can reach every page.
//
//   node tools/changed-pages.mjs <base> [<head>]      (head defaults to HEAD)
//
// Files under apps/<id>/ only touch that app (and the hub, which lists it).
// Docs, Markdown and the dev scripts in tools/ (except the checker itself) touch
// no page. Anything else (shared/, hub/, assets/, build
// config, dependencies, CI, this checker) may touch any page, so all are checked.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const [base, head = 'HEAD'] = process.argv.slice(2);
if (!base) {
  console.error('usage: node tools/changed-pages.mjs <base> [<head>]');
  process.exit(2);
}
const files = execFileSync('git', ['diff', '--name-only', base, head], { encoding: 'utf8' })
  .split('\n')
  .filter(Boolean);

const apps = new Set();
let all = false;
for (const file of files) {
  const app = /^apps\/([^/]+)\//.exec(file);
  if (app) {
    // A deleted app has no page left to check.
    if (existsSync(`apps/${app[1]}`)) apps.add(app[1]);
  } else if (!/^docs\/|\.md$/i.test(file) && !(file.startsWith('tools/') && file !== 'tools/check-mobile.mjs')) {
    all = true;
  }
}
console.log(all ? '' : ['hub', ...apps].join(' '));
