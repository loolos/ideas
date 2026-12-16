import { useEffect, useRef } from 'react';
import { Avatar } from './Avatar';
import { t } from './i18n';
import { relation } from './kinship';
import { PEOPLE, childrenOf, nameOf, parentsOf, spousesOf } from './people';

/**
 * A small drawn family tree centred on one person: grandparents, parents,
 * siblings, spouses and children, each labelled with what they are to that
 * person. Nodes are HTML (so text stays readable); lines are an SVG layer.
 */

const NODE_W = 76;
const GAP = 8;
const ROW_H = 118;
const AV = 40;
const PAD = 8;

interface Placed {
  id: string;
  x: number; // centre
  y: number; // top
}

function byBirth(ids: string[]) {
  return [...new Set(ids)].sort((a, b) => PEOPLE[a].born - PEOPLE[b].born);
}

export function FamilyGraph({ id, onOpen }: { id: string; onOpen: (id: string) => void }) {
  const p = PEOPLE[id];
  const father = p.father;
  const mother = p.mother;
  const parents = [father, mother].filter((x): x is string => !!x);
  const grand = parents.flatMap((pid) => parentsOf(pid).map((g) => ({ g: g.id, of: pid })));
  const siblings = byBirth(parents.flatMap((pid) => childrenOf(pid).map((c) => c.id)).filter((c) => c !== id));
  const spouses = spousesOf(id).map((s) => s.id);
  const kids = childrenOf(id).map((c) => c.id);

  // Middle row: older siblings, the person, younger siblings, then spouses.
  const older = siblings.filter((s) => PEOPLE[s].born <= p.born);
  const younger = siblings.filter((s) => PEOPLE[s].born > p.born);
  const middle = [...older, id, ...younger, ...spouses];

  const rows: string[][] = [];
  if (grand.length) rows.push(grand.map((g) => g.g));
  if (parents.length) rows.push(parents);
  rows.push(middle);
  if (kids.length) rows.push(kids);

  const widest = Math.max(...rows.map((r) => r.length));
  const width = widest * (NODE_W + GAP) - GAP + PAD * 2;
  const height = rows.length * ROW_H;

  const pos = new Map<string, Placed>();
  rows.forEach((row, ri) => {
    const rowW = row.length * (NODE_W + GAP) - GAP;
    const start = (width - rowW) / 2;
    row.forEach((pid, i) => {
      pos.set(`${ri}:${pid}`, { id: pid, x: start + i * (NODE_W + GAP) + NODE_W / 2, y: ri * ROW_H + 6 });
    });
  });
  const at = (ri: number, pid: string) => pos.get(`${ri}:${pid}`);

  const gpRow = grand.length ? 0 : -1;
  const parRow = parents.length ? gpRow + 1 : -1;
  const midRow = parents.length ? parRow + 1 : gpRow + 1;
  const kidRow = kids.length ? midRow + 1 : -1;

  const lines: React.ReactNode[] = [];
  const marriage = (a: Placed, b: Placed, key: string) =>
    lines.push(<line key={key} x1={a.x} y1={a.y + AV / 2} x2={b.x} y2={b.y + AV / 2} className="rc-fg__wed" />);
  /** Lines from a parent (or the middle of a couple) down to children in the next row. */
  const descent = (from: { x: number; y: number }, kidsAt: Placed[], key: string) => {
    if (!kidsAt.length) return;
    const busY = kidsAt[0].y - 14;
    const xs = kidsAt.map((k) => k.x);
    lines.push(
      <path
        key={key}
        className="rc-fg__line"
        d={`M${from.x} ${from.y} V${busY} M${Math.min(from.x, ...xs)} ${busY} H${Math.max(from.x, ...xs)} ${xs.map((x) => `M${x} ${busY} V${kidsAt[0].y}`).join(' ')}`}
      />,
    );
  };

  // Grandparents -> each parent.
  if (gpRow >= 0) {
    for (const pid of parents) {
      const gps = grand.filter((g) => g.of === pid).map((g) => at(gpRow, g.g)!);
      if (!gps.length) continue;
      if (gps.length === 2) marriage(gps[0], gps[1], `gw-${pid}`);
      const mid = { x: gps.reduce((s, g) => s + g.x, 0) / gps.length, y: gps[0].y + (gps.length === 2 ? AV / 2 : AV + 2) };
      const child = at(parRow, pid);
      if (child) descent(mid, [child], `gd-${pid}`);
    }
  }
  // Parents -> person and siblings.
  if (parRow >= 0) {
    const ps = parents.map((pid) => at(parRow, pid)!);
    if (ps.length === 2) marriage(ps[0], ps[1], 'pw');
    const mid = { x: ps.reduce((s, x) => s + x.x, 0) / ps.length, y: ps[0].y + (ps.length === 2 ? AV / 2 : AV + 2) };
    descent(mid, [...older, id, ...younger].map((s) => at(midRow, s)!), 'pd');
  }
  // Person -> spouses: one arc each, stacked, so several marriages stay apart.
  const me = at(midRow, id)!;
  spouses.forEach((s, k) => {
    const o = at(midRow, s)!;
    const top = me.y - 3 - k * 5;
    lines.push(
      <path
        key={`sw-${s}`}
        className="rc-fg__wed"
        d={`M${me.x + AV / 2 - 4} ${me.y + 6} Q${me.x + AV / 2} ${top} ${me.x + AV} ${top} H${o.x - AV / 2} Q${o.x} ${top} ${o.x} ${o.y}`}
      />,
    );
  });
  // Person -> children, from below the person's name.
  if (kidRow >= 0) descent({ x: me.x, y: me.y + 76 }, kids.map((k) => at(kidRow, k)!), 'kd');

  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollLeft = me.x - el.clientWidth / 2;
  }, [id, me.x]);

  const nodes = [...pos.entries()].map(([key, n]) => {
    const isMe = n.id === id;
    const rel = isMe ? t('本人', 'self') : relation(n.id, id);
    return (
      <button
        type="button"
        key={key}
        className={`rc-fg__node${isMe ? ' rc-fg__node--me' : ''}`}
        style={{ left: n.x - NODE_W / 2, top: n.y, width: NODE_W }}
        onClick={() => !isMe && onOpen(n.id)}
      >
        <Avatar id={n.id} size={AV} />
        <span className="rc-fg__name">{nameOf(n.id)}</span>
        <span className="rc-fg__rel">{rel?.replace(/（.*）| \(also .*\)/, '')}</span>
      </button>
    );
  });

  return (
    <div className="rc-fg" ref={scrollRef}>
      <div className="rc-fg__canvas" style={{ width, height }}>
        <svg className="rc-fg__lines" width={width} height={height} aria-hidden="true">
          {lines}
        </svg>
        {nodes}
      </div>
    </div>
  );
}
