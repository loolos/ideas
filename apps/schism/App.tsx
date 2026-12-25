import { tx } from '../../shared/i18n';
import { useMemo, useState } from 'react';
import { AppShell } from '../../shared/ui';
import { createStorage, usePersistentState } from '../../shared/storage';
import { BRANCH, fillName } from './branches';
import { CHAPTERS, VOLUMES } from './chapters';
import { ChapterPlay, type MapView as View } from './ChapterPlay';
import { Ending } from './Ending';
import { dotsAt, mapAt, ordersAt, type Progress } from './engine';
import { MapView } from './MapView';
import { ORDERS, REGION } from './places';
import { Tree } from './Tree';
import type { BranchId, Fill } from './types';
import './schism.css';

const storage = createStorage('schism');

type Sheet = { kind: 'tree'; mark?: { branch: BranchId; no: number } } | { kind: 'region'; id: string } | { kind: 'branch'; id: BranchId } | { kind: 'badges' } | null;

const KIND = { split: tx('分裂', 'Split'), movement: tx('运动', 'Movement'), interlude: tx('插曲', 'Interlude'), mixed: tx('运动+分裂', 'Movement + split') } as const;

export default function App() {
  const [progress, setProgress] = usePersistentState<Progress>(storage, 'progress-v1', {});
  const [playing, setPlaying] = useState<string | null>(null);
  const [ending, setEnding] = useState(false);
  const [sheet, setSheet] = useState<Sheet>(null);
  const [view, setView] = useState<View>({ revealed: false, pins: [], highlight: [], focus: [] });

  const done = useMemo(() => new Set(CHAPTERS.filter((c) => progress[c.id]).map((c) => c.no)), [progress]);
  const lastDone = Math.max(0, ...done);
  const ch = playing ? CHAPTERS.find((c) => c.id === playing)! : null;

  const mapNo = ch ? ch.no : Math.max(1, lastDone);
  const fills: Record<string, Fill> = ch ? ({ ...mapAt(ch.no, view.revealed), ...(view.revealed ? ch.overlay : {}) } as Record<string, Fill>) : mapAt(mapNo, lastDone > 0);
  const kinds = CHAPTERS.map((c) => c.kind);

  const actions = (
    <>
      <button type="button" className="sc-top" onClick={() => setSheet({ kind: 'tree' })}>{tx('树', 'Tree')}</button>
      <button type="button" className="sc-top" onClick={() => setSheet({ kind: 'badges' })}>{tx('徽章', 'Badges')}</button>
    </>
  );

  let panel;
  if (ending) {
    panel = <Ending progress={progress} onBack={() => setEnding(false)} />;
  } else if (ch) {
    panel = (
      <ChapterPlay
        key={ch.id}
        chapter={ch}
        onView={setView}
        onExit={() => setPlaying(null)}
        onShowTree={(branch) => setSheet({ kind: 'tree', mark: { branch, no: ch.no } })}
        onDone={(r) => {
          setProgress((p) => ({ ...p, [ch.id]: r }));
          const next = CHAPTERS.find((c) => c.no === ch.no + 1);
          setPlaying(null);
          if (!next) setEnding(true);
        }}
      />
    );
  } else {
    const nextNo = CHAPTERS.find((c) => !done.has(c.no))?.no;
    panel = (
      <div className="sc-panel">
        <p className="sc-lead">{tx('从耶路撒冷到今天，二十二个分裂、改革与和解的节点。每章听各方说理、给主张站队、投下你自己的一票，再看地图怎么换色、树怎么分枝。', 'From Jerusalem to today: twenty-two moments of schism, reform and reconciliation. In each chapter hear every side, sort their claims and cast your own vote. Then watch the map change colour and the tree branch.')}</p>
        {VOLUMES.map((v) => (
          <section key={v.no} className="sc-vol">
            <h2 className="sc-vol__title">{tx(<>
              卷{v.cn} · {v.title}
            </>, <>Part {v.cn} · {v.title}</>)}</h2>
            {CHAPTERS.filter((c) => c.vol === v.no).map((c) => (
              <button
                type="button"
                key={c.id}
                className={`sc-row${c.no === nextNo ? ' sc-row--next' : ''}`}
                onClick={() => {
                  setEnding(false);
                  setPlaying(c.id);
                }}
              >
                <span className="sc-row__no">{done.has(c.no) ? '✓' : c.no}</span>
                <span className="sc-row__main">
                  <span className="sc-row__title">{c.title}</span>
                  <span className="sc-row__sub">
                    {c.years} · {KIND[c.kind]}
                  </span>
                </span>
              </button>
            ))}
          </section>
        ))}
        <button type="button" className="sc-btn sc-btn--main" disabled={done.size === 0} onClick={() => setEnding(true)}>
          {tx(`回顾：每章你选了什么（已完成 ${done.size}/${CHAPTERS.length}）`, `Look back: what you chose (${done.size}/${CHAPTERS.length} done)`)}
        </button>
        {done.size > 0 && (
          <button
            type="button"
            className="sc-btn sc-btn--ghost"
            onClick={() => {
              if (window.confirm(tx('清空所有进度，从头再来？', 'Clear all progress and start again?'))) setProgress({});
            }}
          >{tx('清空进度', 'Clear progress')}</button>
        )}
      </div>
    );
  }

  return (
    <AppShell title={tx("分枝", 'Branches')} actions={actions}>
      <div className="sc-app">
        <MapView
          fills={fills}
          highlight={ch ? view.highlight : []}
          pins={ch ? view.pins : []}
          dots={dotsAt(ch ? (view.revealed ? ch.no : ch.no - 1) : lastDone)}
          orders={ordersAt(ch ? (view.revealed ? ch.no : ch.no - 1) : lastDone)}
          focus={ch ? view.focus : []}
          inset={ch?.inset ?? null}
          onRegion={(id) => setSheet({ kind: 'region', id })}
        />
        <div className="sc-scroll">{panel}</div>
      </div>
      {sheet && (
        <div className="sc-sheet" role="dialog" aria-modal="true" onClick={() => setSheet(null)}>
          <div className="sc-sheet__panel" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="sc-sheet__close" onClick={() => setSheet(null)} aria-label={tx("关闭", 'Close')}>
              ×
            </button>
            {sheet.kind === 'tree' && (
              <>
                <h2 className="sc-title">{tx('教派之树', 'The tree of churches')}</h2>
                <p className="sc-muted">{tx(<>横向是章节 1–{CHAPTERS.length}。没玩到的枝是虚线和问号；圆圈是运动章，菱形是插曲。点枝的名字看介绍。</>, <>Left to right: chapters 1–{CHAPTERS.length}. Branches you haven’t reached are dashed with a question mark. Circles are movements, diamonds are interludes. Tap a branch name to read about it.</>)}</p>
                <Tree
                  done={ch && view.revealed ? new Set([...done, ch.no]) : done}
                  kinds={kinds}
                  onBranch={(id) => setSheet({ kind: 'branch', id })}
                  mark={sheet.mark}
                />
              </>
            )}
            {sheet.kind === 'branch' && (
              <>
                <h2 className="sc-title" style={{ color: BRANCH[sheet.id].color }}>
                  {BRANCH[sheet.id].name}
                </h2>
                <p>{BRANCH[sheet.id].note}</p>
                <p className="sc-muted">{tx(<>今天：{BRANCH[sheet.id].today}</>, <>Today: {BRANCH[sheet.id].today}</>)}</p>
                <button type="button" className="sc-btn" onClick={() => setSheet({ kind: 'tree' })}>{tx('回到树', 'Back to the tree')}</button>
              </>
            )}
            {sheet.kind === 'region' && (
              <>
                <h2 className="sc-title">{REGION[sheet.id].name}</h2>
                <p>{REGION[sheet.id].info}</p>
                <p className="sc-muted">{tx(<>此刻：{fillName(fills[sheet.id] ?? 'none')}</>, <>Now: {fillName(fills[sheet.id] ?? 'none')}</>)}</p>
              </>
            )}
            {sheet.kind === 'badges' && (
              <>
                <h2 className="sc-title">{tx('修会与骑士团', 'Religious and military orders')}</h2>
                <p className="sc-muted">{tx('它们不是分裂，是天主教内部的团体。玩到对应章节后解锁，地图上的方框就是它们的据点。', 'These are not splits but communities inside the Catholic Church. Play their chapter to unlock them. The squares on the map are their bases.')}</p>
                {ORDERS.map((o) => {
                  const open = done.has(Math.min(...o.places.map((p) => p.from)));
                  return (
                    <div key={o.id} className="sc-card sc-card--order">
                      <div className="sc-card__title">
                        <span className="sc-badge" style={{ color: o.color }}>
                          {o.icon}
                        </span>{' '}
                        {open ? o.name : tx('？？？', '???')}
                      </div>
                      {open ? (
                        <>
                          <p>
                            {tx(<>{o.founded}。{o.habit}。{o.rule}</>, <>{o.founded}. {o.habit}. {o.rule}</>)}
                          </p>
                          <p>🍵 {o.story}</p>
                        </>
                      ) : (
                        <p className="sc-muted">{tx(<>第 {Math.min(...o.places.map((p) => p.from))} 章解锁</>, <>Unlocks in chapter {Math.min(...o.places.map((p) => p.from))}</>)}</p>
                      )}
                    </div>
                  );
                })}
              </>
            )}
          </div>
        </div>
      )}
    </AppShell>
  );
}
