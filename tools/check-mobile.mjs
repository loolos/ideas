// Phone-width check for the hub and every app, against a running preview build.
//
//   npm run build && npm run preview          (in one terminal)
//   npm run check:mobile                      (in another)
//
// For each page and each width and language it clicks through the UI (up to 60 clicks,
// always pressing the least-used button) and audits every state. It fails when:
//   - the page scrolls horizontally,
//   - a visible element sticks out past the right edge of the screen,
//   - a button, link or input is smaller than 32px in either direction,
//   - text is smaller than 12px,
//   - the page has no responsive viewport meta tag, or logs an error.
import { readdirSync, existsSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { chromium } from 'playwright';

const BASE = process.env.BASE_URL ?? 'http://localhost:4173/';
// Widths and UI languages. 320px, the tightest, runs in both languages.
const VIEWS = [[320, 'zh-CN'], [320, 'en'], [375, 'zh-CN'], [414, 'en']];
const MAX_STEPS = Number(process.env.MAX_STEPS ?? 60);
const MIN_TARGET = 32;

const appIds = existsSync('apps')
  ? readdirSync('apps', { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)
  : [];
const pages = [{ name: 'hub', path: '' }, ...appIds.map((id) => ({ name: id, path: `apps/${id}/` }))];
// Page names to check (hub and/or app ids); none means every page.
const only = process.argv.slice(2);
const wanted = (name) => only.length === 0 || only.includes(name);

const browser = await chromium.launch(
  process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {},
);
const problems = new Map();
const report = (page, width, locale, step, msg) => {
  const key = `${page} @${width}px ${locale}: ${msg}`;
  if (!problems.has(key)) problems.set(key, step);
};

/** Runs in the page: returns a list of layout problems in the current state. */
function audit(minTarget) {
  const out = [];
  const vw = document.documentElement.clientWidth;
  const meta = document.querySelector('meta[name="viewport"]')?.getAttribute('content') ?? '';
  if (!meta.includes('width=device-width')) out.push('missing <meta name="viewport" content="width=device-width">');
  if (document.documentElement.scrollWidth > vw + 1) {
    out.push(`page scrolls sideways (${document.documentElement.scrollWidth}px wide in a ${vw}px screen)`);
  }
  // An app may scroll its own full-width area instead of the page. If that area cannot move sideways, anything wider is cut off.
  for (const el of document.body.querySelectorAll('*')) {
    const { overflowX, overflowY } = getComputedStyle(el);
    if (overflowX === 'hidden' && (overflowY === 'auto' || overflowY === 'scroll') && el.clientWidth >= vw - 1 && el.scrollWidth > el.clientWidth + 1) {
      out.push(`screen area is wider than the screen (${el.scrollWidth}px wide in a ${el.clientWidth}px area)`);
    }
  }
  const describe = (el) => {
    const text = (el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30);
    const cls = typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/)[0] : '';
    return `<${el.tagName.toLowerCase()}${cls}>${text ? ` "${text}"` : ''}`;
  };
  const visible = (el) => {
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return s.visibility !== 'hidden' && s.display !== 'none' && r.width > 0 && r.height > 0;
  };
  // Inside a container that scrolls sideways on purpose, overflow is fine.
  const inScroller = (el) => {
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      const ox = getComputedStyle(p).overflowX;
      if (ox === 'auto' || ox === 'scroll' || ox === 'hidden' || ox === 'clip') return true;
    }
    return false;
  };
  for (const el of document.body.querySelectorAll('*')) {
    if (!visible(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.right > vw + 1 && !inScroller(el)) out.push(`${describe(el)} sticks out past the screen edge (right=${Math.round(r.right)})`);
  }
  for (const el of document.querySelectorAll('button, a[href], input:not([type=hidden]), select, textarea, [role=button]')) {
    if (!visible(el) || el.closest('[aria-hidden="true"]')) continue;
    if (el.matches('input[type=checkbox], input[type=radio]') && el.closest('label')) continue;
    const r = el.getBoundingClientRect();
    if (r.width < minTarget || r.height < minTarget) {
      // Inline text links inside a paragraph are exempt.
      if (el.tagName === 'A' && getComputedStyle(el).display === 'inline' && el.closest('p, li')) continue;
      out.push(`${describe(el)} is too small to tap (${Math.round(r.width)}x${Math.round(r.height)}px, need ${minTarget})`);
    }
  }
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const el = n.parentElement;
    if (!el || !n.textContent.trim() || !visible(el)) continue;
    const size = parseFloat(getComputedStyle(el).fontSize);
    if (size < 12) out.push(`${describe(el)} text is ${size}px (min 12)`);
  }
  return out;
}

// Each page × width is its own job; jobs run in parallel, CONCURRENCY at a time
// (default: one per CPU core), since a walk mostly waits on the page.
async function walk(name, path, width, locale) {
  const context = await browser.newContext({ locale, viewport: { width, height: 740 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
  const page = await context.newPage();
  page.on('pageerror', (e) => report(name, width, locale, '-', `page error: ${e.message}`));
  page.on('dialog', (d) => d.dismiss());
  await page.goto(BASE + path);
  await page.waitForLoadState('networkidle');
  const clicked = new Map();
  for (let step = 0; step <= MAX_STEPS; step++) {
    for (const msg of await page.evaluate(audit, MIN_TARGET)) report(name, width, locale, step, msg);
    if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${name}-${width}-${locale}-${String(step).padStart(2, '0')}.png` });
    // Click the visible, enabled control used least so far (ties: last in the page, where "next" and "confirm" usually are),
    // so the walk keeps moving forward through menus, games and dialogs.
    const target = await page.evaluateHandle((counts) => {
      // Only the open modal can be clicked while there is one.
      const root = document.querySelector('[aria-modal="true"]') ?? document;
      const els = [...root.querySelectorAll('button:not([disabled]), [role=button]')].filter((el) => {
        const r = el.getBoundingClientRect();
        const key = (el.textContent || el.getAttribute('aria-label') || '').trim();
        return r.width > 0 && r.height > 0 && !/clear|清除|delete|删除|reset|重置|清零|remove|install|language/i.test(key) && !/^[−–-]\s*\d*$/.test(key);
      });
      let best = null;
      let bestCount = Infinity;
      for (const el of els) {
        const key = (el.textContent || el.getAttribute('aria-label') || '').trim();
        const n = counts[key] ?? 0;
        if (n <= bestCount) [best, bestCount] = [el, n];
      }
      return bestCount < 10 ? best : null;
    }, Object.fromEntries(clicked));
    const el = target.asElement();
    if (!el) break;
    const key = ((await el.textContent()) || (await el.getAttribute('aria-label')) || '').trim();
    clicked.set(key, (clicked.get(key) ?? 0) + 1);
    // A control that can't be clicked (covered, mid-animation) is skipped quickly: waiting
    // the default 2s for each one made a single page take close to a minute.
    await el.click({ timeout: 500 }).catch(() => {});
    await page.waitForTimeout(150);
    if (!page.url().startsWith(BASE + path)) {
      await page.goto(BASE + path);
    }
  }
  await context.close();
}

const jobs = pages
  .filter((p) => wanted(p.name))
  .flatMap(({ name, path }) => VIEWS.map(([width, locale]) => () => walk(name, path, width, locale)));
const workers = Math.max(1, Number(process.env.CONCURRENCY) || availableParallelism());
await Promise.all(
  Array.from({ length: Math.min(workers, jobs.length) }, async () => {
    while (jobs.length) await jobs.shift()();
  }),
);
await browser.close();

if (problems.size) {
  console.error(`${problems.size} phone-layout problem(s):`);
  for (const [msg, step] of [...problems].sort(([a], [b]) => a.localeCompare(b))) console.error(`  - ${msg}${step === '-' ? '' : ` (after ${step} click(s))`}`);
  process.exit(1);
}
console.log(`Phone layout OK: ${pages.filter((p) => wanted(p.name)).length} page(s) at ${VIEWS.map((v) => v.join('px ')).join(', ')}`);
