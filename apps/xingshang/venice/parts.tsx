import { PortraitArt } from '../Portrait';
import { CREW, GOODS, HARD, KIND_NAME, PORTS, STATS, STAT_NAME, type CrewId, type Hard, type Kind, type Stat } from './data';
import type { Game, Note } from './engine';
import type { News } from './news';

export function Face({ id, size = 40, badge }: { id: CrewId; size?: number; badge?: string }) {
  const p = CREW[id];
  return (
    <span className="xs-member__face">
      <span className="xs-face" style={{ width: size, height: size, background: p.color }} aria-hidden>
        <PortraitArt who={id} />
      </span>
      {badge && <span className="xs-badge xs-badge--hurt">{badge}</span>}
    </span>
  );
}

export const KindChip = ({ kind }: { kind: Kind }) => <span className={`xs-chip xv-chip--${kind}`}>{KIND_NAME[kind]}</span>;

/** Marks a kind that is harder than usual, in two strengths. */
export const HardTag = ({ level }: { level: Hard }) => <span className={`xv-hard xv-hard--${level}`}>{HARD[level].name}</span>;

/** 「海盗 非常难 海关 有些难」, the worst first. */
export function HardList({ kinds }: { kinds: Partial<Record<Kind, Hard>> }) {
  const list = (Object.entries(kinds) as [Kind, Hard][]).sort((a, b) => b[1] - a[1]);
  return (
    <span className="xv-hards">
      {list.map(([k, level]) => (
        <span key={k} className="xs-nowrap">
          {KIND_NAME[k]}
          <HardTag level={level} />
        </span>
      ))}
    </span>
  );
}

/** A port's news with what it does to trade and the trip there. */
export function NewsBox({ news, hard = 1 }: { news: News; hard?: Hard }) {
  const pc = (m: number) => `${m > 1 ? '+' : '−'}${Math.abs(Math.round((m - 1) * 100))}%`;
  const fx: { text: string; good: boolean }[] = [];
  if (news.sell) fx.push({ text: `${GOODS[news.sell[0]].emoji} ${GOODS[news.sell[0]].name}卖价 ${pc(news.sell[1])}`, good: news.sell[1] > 1 });
  if (news.buy) fx.push({ text: `${GOODS[news.buy[0]].emoji} ${GOODS[news.buy[0]].name}买价 ${pc(news.buy[1])}`, good: news.buy[1] < 1 });
  if (news.all) fx.push({ text: news.all > 1 ? `所有卖价 ${pc(news.all)}` : `关税加重，所有卖价 ${pc(news.all)}`, good: news.all > 1 });
  if (news.rare) fx.push({ text: `珍稀货：${GOODS[news.rare].emoji} ${GOODS[news.rare].name}，买价 ${GOODS[news.rare].buy}`, good: true });
  if (news.risk) fx.push({ text: `去的路上${KIND_NAME[news.risk]}${HARD[hard].name}，一定会碰到`, good: false });
  return (
    <span className="xv-news">
      <span>
        <b>近况</b> {news.text}
      </span>
      {fx.map((f) => (
        <span key={f.text} className={f.good ? 'xs-ok' : 'xs-bad'}>
          {f.text}
        </span>
      ))}
    </span>
  );
}

/** Four stats in one line; `use` dims those that no trouble ahead asks for, `base` shows what has grown since the start, `weak` takes one off each. */
export function StatLine({ stats, weak, use, base }: { stats: Record<Stat, number>; weak?: boolean; use?: Stat[]; base?: Record<Stat, number> }) {
  return (
    <span className={weak ? 'xv-stats xv-stats--weak' : 'xv-stats'}>
      {STATS.map((s) => (
        <span key={s} className={`xv-stat${use ? (use.includes(s) ? ' xv-stat--on' : ' xv-stat--idle') : ''}${base && stats[s] > base[s] ? ' xv-stat--up' : ''}`}>
          {STAT_NAME[s]} <b>{Math.max(0, stats[s] - (weak ? 1 : 0))}</b>
          {base && stats[s] > base[s] && <span className="xv-stat__up" aria-label={`涨了 ${stats[s] - base[s]}`}>↑{stats[s] - base[s] > 1 ? stats[s] - base[s] : ''}</span>}
        </span>
      ))}
    </span>
  );
}

export function Notes({ notes }: { notes: Note[] }) {
  if (!notes.length) return null;
  return (
    <ul className="xs-log xv-notes">
      {notes.map((n, i) => (
        <li key={i} className={`xs-log__item xs-log__item--${n.tone}`}>
          {n.who?.slice(0, 1).map((c) => <Face key={c} id={c} size={22} />)}
          <span>{n.text}</span>
        </li>
      ))}
    </ul>
  );
}

const LegTitle = ({ l }: { l: Game['log'][number] }) => (
  <div className="xs-log__leg">
    第 {l.trip} 趟 {PORTS[l.from].name} → {PORTS[l.to].name}
  </div>
);

export function VoyageLog({ log }: { log: Game['log'] }) {
  if (!log.length) return <p className="xs-muted xs-small">还没有出过海。</p>;
  return (
    <ol className="xs-log">
      {[...log].reverse().map((l) => (
        <li key={l.trip}>
          <LegTitle l={l} />
          <ul>
            {l.items.map((n, i) => (
              <li key={i} className={`xs-log__item xs-log__item--${n.tone}`}>
                <span>{n.text}</span>
              </li>
            ))}
            {!l.items.length && <li className="xs-log__item xs-log__item--note">还没遇到什么事。</li>}
          </ul>
        </li>
      ))}
    </ol>
  );
}
