// First-time player test: play an app through a phone screen, one tap at a time.
// The method (who plays, what to write down) is in docs/PLAYTEST.md.
//
//   npm run build && npm run preview          (in one terminal)
//   npm run playtest -- start <app>           (in another; keeps the browser open)
//   npm run playtest -- look | tap "开始" | tap 180,420 | drag 180,500 180,200 | wait 3 | back
//   npm run playtest -- note <kind> <1-3> "what the player could not follow"
//   npm run playtest -- report | stop
//
// Every command prints what a player would notice: a screenshot path, the text that is new
// on the screen, and how long it takes to read. Text beyond a hurried player's patience is
// cut, because that is where real people stop. Session files go to playtest/<app>-<time>/.
import { appendFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import path from 'node:path';
import { chromium } from 'playwright';

const BASE = process.env.BASE_URL ?? 'http://localhost:4173/';
const PORT = Number(process.env.PLAYTEST_PORT ?? 4180);
/** Characters read per block before a hurried player skips the rest. */
const PATIENCE = Number(process.env.PATIENCE ?? 50);
/** Explanatory characters allowed on one screen (docs/CONVENTIONS.md). */
const SCREEN_BUDGET = 100;
/** Rough silent reading speed on a phone, Chinese characters per second. */
const CHARS_PER_SECOND = 6;
const KINDS = ['confusing', 'too-long', 'too-much', 'no-next-step', 'no-feedback', 'bug', 'good'];

/** Runs in the page: the blocks of text a player can see right now, not covered or off screen. */
function readScreen() {
  const blocks = new Map();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const el = n.parentElement;
    if (!el || !n.textContent.trim() || el.closest('script, style, noscript')) continue;
    if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    const range = document.createRange();
    range.selectNodeContents(n);
    const seen = [...range.getClientRects()].some((r) => {
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      if (r.width === 0 || x < 0 || y < 0 || x > innerWidth || y > innerHeight) return false;
      // elementFromPoint skips pointer-events: none, so look for a cover that is unrelated.
      const top = document.elementFromPoint(x, y);
      return !top || top.contains(el) || el.contains(top) || getComputedStyle(el).pointerEvents === 'none';
    });
    if (!seen) continue;
    let block = el;
    while (block.parentElement && getComputedStyle(block).display.startsWith('inline')) block = block.parentElement;
    blocks.set(block, (blocks.get(block) ?? '') + n.textContent);
  }
  return [...blocks].map(([el, text]) => ({
    text: text.replace(/\s+/g, ' ').trim(),
    popup: Boolean(el.closest('dialog, [aria-modal="true"], [role=dialog], [role=status], [role=tooltip], [role=alert]')),
    control: Boolean(el.closest('button, a[href], [role=button], summary, label')),
  }));
}

/** Chinese characters, with each Latin word counted as two. */
const length = (text) => (text.match(/\p{Script=Han}/gu) ?? []).length + 2 * (text.match(/[A-Za-z]+/g) ?? []).length;
/** Sentences cost reading time; labels, numbers and names are taken in at a glance. */
const isProse = (text) => length(text) >= 12;

function skim(text) {
  if (length(text) <= PATIENCE) return text;
  let end = 0;
  for (let used = 0; end < text.length && used < PATIENCE; end++) if (/\p{L}/u.test(text[end])) used++;
  return `${text.slice(0, end)}… [player stops here, ${length(text)} characters in total]`;
}

async function start(app) {
  if (!app) throw new Error('usage: playtest start <app id, or hub>');
  const stamp = new Date().toISOString().slice(0, 19).replaceAll(':', '');
  const dir = path.resolve('playtest', `${app}-${stamp}`);
  mkdirSync(dir, { recursive: true });
  const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
  // A new context has no saves, so the app treats this as a first visit.
  const context = await browser.newContext({
    viewport: { width: 375, height: 740 },
    hasTouch: true,
    isMobile: true,
    deviceScaleFactor: 1,
    locale: process.env.PLAYTEST_LOCALE ?? 'zh-CN',
  });
  const page = await context.newPage();
  page.setDefaultTimeout(3000);
  const steps = [];
  const notes = [];
  const errors = [];
  let known = new Set();
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('dialog', (d) => {
    errors.push(`browser dialog: ${d.message()}`);
    void d.accept();
  });
  await page.goto(BASE + (app === 'hub' ? '' : `apps/${app}/`));
  await page.waitForLoadState('networkidle');

  async function look(action, warnings = []) {
    await page.waitForTimeout(700);
    const step = steps.length;
    const shot = path.join(dir, `${String(step).padStart(3, '0')}.png`);
    await page.screenshot({ path: shot });
    const blocks = await page.evaluate(readScreen);
    const fresh = blocks.filter((b) => !known.has(b.text));
    known = new Set([...known, ...blocks.map((b) => b.text)]);
    const prose = blocks.filter((b) => isProse(b.text)).reduce((sum, b) => sum + length(b.text), 0);
    const freshProse = fresh.filter((b) => isProse(b.text)).reduce((sum, b) => sum + length(b.text), 0);
    const popup = blocks.filter((b) => b.popup && isProse(b.text)).reduce((sum, b) => sum + length(b.text), 0);
    if (prose > SCREEN_BUDGET) warnings.push(`${prose} characters of sentences on this screen (budget ${SCREEN_BUDGET})`);
    if (popup > PATIENCE) warnings.push(`${popup} characters of sentences in a pop-up (limit ${PATIENCE})`);
    for (const e of errors.splice(0)) warnings.push(`page error: ${e}`);
    const entry = { step, action, shot, prose, freshProse, seconds: Math.round(freshProse / CHARS_PER_SECOND), warnings };
    steps.push(entry);
    appendFileSync(path.join(dir, 'log.jsonl'), `${JSON.stringify({ ...entry, blocks })}\n`);
    return [
      `#${step} ${action}`,
      `screen: ${shot}`,
      `reading: ${freshProse} new characters of sentences, about ${entry.seconds}s`,
      ...warnings.map((w) => `! ${w}`),
      ...fresh.map((b) => `${b.control ? '[tap] ' : b.popup ? '[pop-up] ' : ''}${skim(b.text)}`),
    ].join('\n');
  }

  const point = (text) => {
    const m = /^(\d+),(\d+)$/.exec(text ?? '');
    return m && { x: Number(m[1]), y: Number(m[2]) };
  };

  async function tap(what) {
    let at = point(what);
    if (!at) {
      // Exact label first, then the first control or text on screen that contains it.
      const candidates = [
        page.getByRole('button', { name: what, exact: true }),
        page.getByText(what, { exact: true }),
        page.getByRole('button', { name: what }),
        page.getByText(what),
      ];
      for (const list of candidates) {
        for (const el of await list.all()) {
          const box = (await el.isVisible()) && (await el.boundingBox().catch(() => null));
          if (!box) continue;
          const c = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
          if (c.x < 0 || c.x > 375 || c.y < 0 || c.y > 740) continue;
          const reachable = await el.evaluate((node, p) => {
            const top = document.elementFromPoint(p.x, p.y);
            return Boolean(top && (node.contains(top) || top.contains(node)));
          }, c);
          if (reachable) at ??= c;
        }
        if (at) break;
      }
      if (!at) return `The player sees no "${what}" on this screen (it may be covered, or need a scroll).`;
    }
    const before = await page.evaluate(() => document.body.innerHTML);
    const target = await page.evaluate(({ x, y }) => {
      const el = document.elementFromPoint(x, y)?.closest('button, a[href], input, select, summary, label, canvas, svg, [role=button]');
      return el ? { disabled: el.matches(':disabled, [aria-disabled="true"]') } : null;
    }, at);
    await page.touchscreen.tap(at.x, at.y);
    await page.waitForTimeout(500);
    const warnings = [];
    if (target?.disabled) warnings.push('tapped a disabled control');
    else if (before === (await page.evaluate(() => document.body.innerHTML))) {
      warnings.push(target ? 'nothing in the page changed (check the screenshot if it is a canvas)' : 'tapped something that does not react');
    }
    return look(`tap ${what}`, warnings);
  }

  async function drag(from, to) {
    const [a, b] = [point(from), point(to)];
    if (!a || !b) return 'usage: drag x,y x,y';
    const cdp = await context.newCDPSession(page);
    const send = (type, touchPoints) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints });
    await send('touchStart', [a]);
    for (let i = 1; i <= 12; i++) {
      await send('touchMove', [{ x: a.x + ((b.x - a.x) * i) / 12, y: a.y + ((b.y - a.y) * i) / 12 }]);
      await page.waitForTimeout(16);
    }
    // Rest the finger before lifting it, so the page does not keep gliding under the next tap.
    await page.waitForTimeout(150);
    await send('touchMove', [b]);
    await send('touchEnd', []);
    await cdp.detach();
    return look(`drag ${from} to ${to}`);
  }

  function note(kind, severity, ...words) {
    if (!KINDS.includes(kind) || !/^[1-3]$/.test(severity ?? '') || !words.length) {
      return `usage: note <${KINDS.join('|')}> <1 small, 2 slows down, 3 would quit> "text"`;
    }
    const entry = { step: steps.length - 1, kind, severity: Number(severity), text: words.join(' ') };
    notes.push(entry);
    appendFileSync(path.join(dir, 'notes.jsonl'), `${JSON.stringify(entry)}\n`);
    return `noted at #${entry.step}`;
  }

  function report() {
    const seconds = steps.reduce((sum, s) => sum + s.seconds, 0);
    const heaviest = [...steps].sort((a, b) => b.freshProse - a.freshProse).slice(0, 8).filter((s) => s.freshProse > 0);
    const link = (step) => `[#${step}](${path.basename(steps[step].shot)})`;
    const lines = [
      `# Playtest: ${app}`,
      '',
      `${steps.length} screens, about ${seconds}s of reading.`,
      '',
      '## What the player noted',
      '',
      ...[...notes].sort((a, b) => b.severity - a.severity).map((n) => `- ${n.severity} ${n.kind} ${link(n.step)}: ${n.text}`),
      '',
      '## Heaviest reading',
      '',
      ...heaviest.map((s) => `- ${link(s.step)} ${s.freshProse} characters, ${s.seconds}s, after "${s.action}"`),
      '',
      '## Automatic warnings',
      '',
      ...steps.flatMap((s) => s.warnings.map((w) => `- ${link(s.step)} ${w}`)),
      '',
    ];
    const file = path.join(dir, 'report.md');
    writeFileSync(file, lines.join('\n'));
    return `${lines.join('\n')}\nsaved to ${file}`;
  }

  const commands = {
    look: () => look('look'),
    tap: (...words) => tap(words.join(' ')),
    drag,
    wait: async (s = '2') => {
      await page.waitForTimeout(Math.min(Number(s) || 2, 60) * 1000);
      return look(`wait ${s}s`);
    },
    back: async () => {
      await page.goBack();
      return look('back');
    },
    reload: async () => {
      await page.reload();
      return look('reload');
    },
    note,
    report,
  };

  // One command at a time, in the order they arrive.
  let queue = Promise.resolve();
  const server = createServer(async (req, res) => {
    let body = '';
    for await (const chunk of req) body += chunk;
    const [name, ...args] = JSON.parse(body || '[]');
    if (name === 'stop') {
      res.end(report());
      await browser.close();
      server.close();
      return;
    }
    queue = queue.then(async () => {
      const run = Object.hasOwn(commands, name) ? commands[name] : null;
      res.end(run ? await Promise.resolve(run(...args)).catch((e) => `failed: ${e.message}`) : `unknown command: ${name}`);
    });
  });
  server.listen(PORT, '127.0.0.1');
  console.log(await look('open the app for the first time'));
  console.log(`\nPlaying on port ${PORT}. Send commands from another terminal; "stop" ends the session.`);
}

const [command, ...args] = process.argv.slice(2);
if (command === 'start') await start(args[0]);
else if (!command) console.log('usage: playtest start <app> | look | tap | drag | wait | back | reload | note | report | stop');
else {
  const res = await fetch(`http://127.0.0.1:${PORT}`, { method: 'POST', body: JSON.stringify([command, ...args]) }).catch(() => null);
  if (!res) {
    console.error('No session is open. Run "npm run playtest -- start <app>" first.');
    process.exit(1);
  }
  console.log(await res.text());
}
