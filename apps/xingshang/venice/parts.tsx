import { tx } from '../../../shared/i18n';
import { PortraitArt } from '../Portrait';
import { CREW, GOODS, HARD, KIND_NAME, PORTS, STATS, SURGE, STAT_NAME, type CrewId, type Hard, type Kind, type Stat } from './data';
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

/** Marks a kind that is harder than usual, in three strengths. */
export const HardTag = ({ level }: { level: Hard }) => <span className={`xv-hard xv-hard--${level}`}>{HARD[level].name}</span>;

/** Marks a port where every risk on the way is harder this trip. */
export const SurgeTag = () => (
  <span className="xs-nowrap xv-surge">
    <span className="xv-hard xv-hard--2">{SURGE.name}</span>
  </span>
);

/** 「海盗 很难 海关 有些难」, the worst first. */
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
  if (news.sell) fx.push({ text: tx(`${GOODS[news.sell[0]].emoji} ${GOODS[news.sell[0]].name}卖价 ${pc(news.sell[1])}`, `${GOODS[news.sell[0]].emoji} ${GOODS[news.sell[0]].name} sells ${pc(news.sell[1])}`), good: news.sell[1] > 1 });
  if (news.buy) fx.push({ text: tx(`${GOODS[news.buy[0]].emoji} ${GOODS[news.buy[0]].name}买价 ${pc(news.buy[1])}`, `${GOODS[news.buy[0]].emoji} ${GOODS[news.buy[0]].name} costs ${pc(news.buy[1])}`), good: news.buy[1] < 1 });
  if (news.all) fx.push({ text: news.all > 1 ? tx(`所有卖价 ${pc(news.all)}`, `All sale prices ${pc(news.all)}`) : tx(`关税加重，所有卖价 ${pc(news.all)}`, `Higher duties: all sale prices ${pc(news.all)}`), good: news.all > 1 });
  if (news.rare) fx.push({ text: tx(`珍稀货：${GOODS[news.rare].emoji} ${GOODS[news.rare].name}，买价 ${GOODS[news.rare].buy}`, `Rare: ${GOODS[news.rare].emoji} ${GOODS[news.rare].name}, costs ${GOODS[news.rare].buy}`), good: true });
  if (news.risk) fx.push({ text: tx(`去的路上${KIND_NAME[news.risk]}${HARD[hard].name}，一定会碰到`, `On the way: ${KIND_NAME[news.risk]} ${HARD[hard].name}, certain to come`), good: false });
  return (
    <span className="xv-news">
      <span>
        <b>{tx('近况', 'News')}</b> {news.text}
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
          {base && stats[s] > base[s] && <span className="xv-stat__up" aria-label={tx(`涨了 ${stats[s] - base[s]}`, `up ${stats[s] - base[s]}`)}>↑{stats[s] - base[s] > 1 ? stats[s] - base[s] : ''}</span>}
        </span>
      ))}
    </span>
  );
}

/** Home town, with the country it is in today. */
export function Home({ id }: { id: CrewId }) {
  return <span className="xs-small xs-muted xv-home">{tx('家乡：', 'Home: ')}{CREW[id].home}</span>;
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
  <div className="xs-log__leg">{tx(<>
    第 {l.trip} 趟 {PORTS[l.from].name} → {PORTS[l.to].name}
  </>, <>Trip {l.trip} {PORTS[l.from].name} → {PORTS[l.to].name}</>)}</div>
);

export function VoyageLog({ log }: { log: Game['log'] }) {
  if (!log.length) return <p className="xs-muted xs-small">{tx('还没有出过海。', 'Not been to sea yet.')}</p>;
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
            {!l.items.length && <li className="xs-log__item xs-log__item--note">{tx('还没遇到什么事。', 'Nothing has happened yet.')}</li>}
          </ul>
        </li>
      ))}
    </ol>
  );
}
