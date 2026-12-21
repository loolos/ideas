import { useEffect, useMemo, useRef, useState } from 'react';
import { AppShell } from '../../shared/ui';
import { createStorage, usePersistentState } from '../../shared/storage';
import { ERAS } from './eras';
import { MapView } from './MapView';
import { PLACES } from './places';
import { POLITIES, type PolityId } from './polities';
import type { Era } from './types';
import './iberia.css';

const storage = createStorage('iberia');

type Tab = 'polities' | 'cultures' | 'events';

interface LegendRow {
  p: PolityId;
  labels: string[];
  notes: string[];
  small: boolean;
}

/** States and peoples of an era, in the order they appear on the map, minus the outside. */
function legend(era: Era): LegendRow[] {
  const rows = new Map<PolityId, LegendRow>();
  const add = (p: PolityId, label: string | undefined, note: string | undefined, small: boolean) => {
    if (p === 'france') return;
    const row = rows.get(p) ?? { p, labels: [], notes: [], small };
    if (label && label !== POLITIES[p].name && !row.labels.includes(label)) row.labels.push(label);
    if (note && !row.notes.includes(note)) row.notes.push(note);
    row.small = row.small && small;
    rows.set(p, row);
  };
  for (const a of era.areas) add(a.p, a.label, a.note, false);
  for (const a of era.africa) add(a.p, a.label, a.note, false);
  for (const pin of era.pins) add(pin.p, PLACES[pin.place].name, pin.note, true);
  return [...rows.values()];
}

function Intro({ onClose }: { onClose: () => void }) {
  return (
    <div className="ib-modal" role="dialog" aria-modal="true" aria-labelledby="ib-intro-title" onClick={onClose}>
      <div className="ib-modal__card" onClick={(e) => e.stopPropagation()}>
        <h2 id="ib-intro-title">双柱志</h2>
        <p>
          古人把直布罗陀海峡两岸的两座山叫作"赫拉克勒斯之柱"：北岸是直布罗陀巨岩，南岸是休达附近的山。双柱之间，是欧洲与非洲、地中海与大西洋相会的地方。
        </p>
        <p>
          这里按时间顺序记下伊比利亚半岛（今西班牙、葡萄牙）和海峡南岸从远古人类到今天的政权、文化与大事。拖动下方的时间轴换一个时代，点地图上的色块看是谁，点圆形编号看那里发生了什么。
        </p>
        <p className="ib-muted">地图边界都是示意，许多时期的疆界本来就模糊、多变，史料也有争议。</p>
        <button type="button" className="ib-btn ib-btn--primary" onClick={onClose}>
          开卷
        </button>
      </div>
    </div>
  );
}

function Timeline({ index, onPick }: { index: number; onPick: (i: number) => void }) {
  const listRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = listRef.current?.children[index] as HTMLElement | undefined;
    el?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }, [index]);
  return (
    <nav className="ib-time" aria-label="时间轴">
      <button type="button" className="ib-time__step" onClick={() => onPick(index - 1)} disabled={index === 0} aria-label="上一个时代">
        ‹
      </button>
      <div className="ib-time__list" ref={listRef}>
        {ERAS.map((e, i) => (
          <button
            type="button"
            key={e.id}
            className={`ib-chip${i === index ? ' ib-chip--on' : ''}`}
            onClick={() => onPick(i)}
            aria-current={i === index ? 'true' : undefined}
          >
            <span className="ib-chip__span">{e.span}</span>
            <span className="ib-chip__title">{e.title}</span>
          </button>
        ))}
      </div>
      <button
        type="button"
        className="ib-time__step"
        onClick={() => onPick(index + 1)}
        disabled={index === ERAS.length - 1}
        aria-label="下一个时代"
      >
        ›
      </button>
    </nav>
  );
}

export function App() {
  const [eraId, setEraId] = usePersistentState(storage, 'era', ERAS[0].id);
  const [introSeen, setIntroSeen] = usePersistentState(storage, 'intro-v1', false);
  const [showIntro, setShowIntro] = useState(!introSeen);
  const [showBorders, setShowBorders] = useState(false);
  const index = Math.max(0, ERAS.findIndex((e) => e.id === eraId));
  const era = ERAS[index];
  const rows = useMemo(() => legend(era), [era]);
  const [tab, setTab] = useState<Tab>(rows.length ? 'polities' : 'events');
  const [selPolity, setSelPolity] = useState<PolityId | null>(null);
  const [selEvent, setSelEvent] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const pick = (i: number) => {
    const next = ERAS[Math.min(ERAS.length - 1, Math.max(0, i))];
    if (next.id === era.id) return;
    setEraId(next.id);
    setSelPolity(null);
    setSelEvent(null);
    if (tab === 'polities' && legend(next).length === 0) setTab('events');
    if (tab !== 'polities' && legend(next).length > 0 && legend(era).length === 0) setTab('polities');
    scrollRef.current?.scrollTo({ top: 0 });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (showIntro || (e.target as HTMLElement).closest?.('input, textarea')) return;
      if (e.key === 'ArrowLeft') pick(index - 1);
      if (e.key === 'ArrowRight') pick(index + 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const scrollTo = (id: string) => {
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }));
  };

  const onPolity = (p: PolityId) => {
    setSelPolity((cur) => (cur === p ? null : p));
    setSelEvent(null);
    setTab('polities');
    scrollTo(`ib-pol-${p}`);
  };
  const onEvent = (i: number) => {
    setSelEvent(i);
    setSelPolity(null);
    setTab('events');
    scrollTo(`ib-ev-${i}`);
  };

  const closeIntro = () => {
    setShowIntro(false);
    setIntroSeen(true);
  };

  return (
    <AppShell
      title="双柱志"
      actions={
        <>
          <button
            type="button"
            className={`ib-top${showBorders ? ' ib-top--on' : ''}`}
            onClick={() => setShowBorders((v) => !v)}
            aria-pressed={showBorders}
          >
            今日国界
          </button>
          <button type="button" className="ib-top" onClick={() => setShowIntro(true)} aria-label="关于双柱志">
            ?
          </button>
        </>
      }
    >
      <div className="ib-app">
        <div className="ib-mapcol">
          <MapView
            era={era}
            selPolity={selPolity}
            selEvent={selEvent}
            showBorders={showBorders}
            onPolity={onPolity}
            onEvent={onEvent}
          />
          <Timeline index={index} onPick={pick} />
        </div>
        <div className="ib-scroll" ref={scrollRef}>
          <div className="ib-panel">
            <p className="ib-span">
              {era.span}
              <span className="ib-muted"> · 第 {index + 1}/{ERAS.length} 卷</span>
            </p>
            <h2 className="ib-title">{era.title}</h2>
            <p className="ib-summary">{era.summary}</p>
            <div className="ib-tabs" role="tablist">
              {rows.length > 0 && (
                <button type="button" role="tab" aria-selected={tab === 'polities'} className="ib-tab" onClick={() => setTab('polities')}>
                  政权与族群 <span className="ib-count">{rows.length}</span>
                </button>
              )}
              <button type="button" role="tab" aria-selected={tab === 'cultures'} className="ib-tab" onClick={() => setTab('cultures')}>
                文化 <span className="ib-count">{era.cultures.length}</span>
              </button>
              <button type="button" role="tab" aria-selected={tab === 'events'} className="ib-tab" onClick={() => setTab('events')}>
                大事 <span className="ib-count">{era.events.length}</span>
              </button>
            </div>

            {tab === 'polities' && rows.length > 0 && (
              <ul className="ib-list">
                {rows.map((r) => {
                  const pol = POLITIES[r.p];
                  const on = selPolity === r.p;
                  return (
                    <li key={r.p} id={`ib-pol-${r.p}`}>
                      <button type="button" className={`ib-row${on ? ' ib-row--on' : ''}`} onClick={() => onPolity(r.p)} aria-pressed={on}>
                        <span className={`ib-swatch${r.small ? ' ib-swatch--small' : ''}`} style={{ background: pol.color }} />
                        <span className="ib-row__body">
                          <span className="ib-row__name">
                            {pol.name}
                            {pol.kind === 'people' && <span className="ib-tag">族群</span>}
                          </span>
                          {r.labels.length > 0 && <span className="ib-row__sub">{r.labels.join('、')}</span>}
                          <span className="ib-row__text">{pol.desc}</span>
                          {r.notes.map((n) => (
                            <span key={n} className="ib-row__note">
                              {n}
                            </span>
                          ))}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}

            {tab === 'cultures' && (
              <ul className="ib-list">
                {era.cultures.map((c) => (
                  <li key={c.name} className="ib-item">
                    <h3 className="ib-item__name">{c.name}</h3>
                    <p className="ib-item__text">{c.text}</p>
                    {c.place && <p className="ib-item__place">📍 {PLACES[c.place].name}</p>}
                  </li>
                ))}
              </ul>
            )}

            {tab === 'events' && (
              <ol className="ib-list">
                {era.events.map((e, i) => {
                  const on = selEvent === i;
                  return (
                    <li key={`${e.year}-${e.title}`} id={`ib-ev-${i}`}>
                      <button
                        type="button"
                        className={`ib-row ib-row--event${on ? ' ib-row--on' : ''}`}
                        onClick={() => (on ? setSelEvent(null) : onEvent(i))}
                        aria-pressed={on}
                      >
                        <span className={`ib-num${e.place ? '' : ' ib-num--none'}`}>{i + 1}</span>
                        <span className="ib-row__body">
                          <span className="ib-row__year">
                            {e.year}
                            {e.tag && <span className="ib-tag ib-tag--warn">{e.tag}</span>}
                          </span>
                          <span className="ib-row__name">{e.title}</span>
                          <span className="ib-row__text">{e.text}</span>
                          {e.place && <span className="ib-row__note">📍 {PLACES[e.place].name}</span>}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            )}

            <div className="ib-nav">
              <button type="button" className="ib-btn" onClick={() => pick(index - 1)} disabled={index === 0}>
                ‹ {index > 0 ? ERAS[index - 1].title : '开端'}
              </button>
              <button type="button" className="ib-btn" onClick={() => pick(index + 1)} disabled={index === ERAS.length - 1}>
                {index < ERAS.length - 1 ? ERAS[index + 1].title : '今天'} ›
              </button>
            </div>
          </div>
        </div>
      </div>
      {showIntro && <Intro onClose={closeIntro} />}
    </AppShell>
  );
}
