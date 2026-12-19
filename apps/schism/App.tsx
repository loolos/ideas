import { useMemo, useState } from 'react';
import { AppShell } from '../../shared/ui';
import { createStorage, usePersistentState } from '../../shared/storage';
import { BRANCH, fillName } from './branches';
import { CHAPTERS, VOLUMES } from './chapters';
import { ChapterPlay, type MapView as View } from './ChapterPlay';
import { Ending } from './Ending';
import { dotsAt, mapAt, ordersAt, walk, type Progress } from './engine';
import { MapView } from './MapView';
import { ORDERS, REGION } from './places';
import { Tree } from './Tree';
import type { BranchId, Fill } from './types';
import './schism.css';

const storage = createStorage('schism');

type Sheet = { kind: 'tree' } | { kind: 'region'; id: string } | { kind: 'branch'; id: BranchId } | { kind: 'badges' } | null;

const KIND = { split: '分裂', movement: '运动', interlude: '插曲', mixed: '运动+分裂' } as const;

export default function App() {
  const [progress, setProgress] = usePersistentState<Progress>(storage, 'progress-v1', {});
  const [playing, setPlaying] = useState<string | null>(null);
  const [ending, setEnding] = useState(false);
  const [sheet, setSheet] = useState<Sheet>(null);
  const [view, setView] = useState<View>({ revealed: false, pins: [], highlight: [], focus: [], you: 'trunk' });

  const done = useMemo(() => new Set(CHAPTERS.filter((c) => progress[c.id]).map((c) => c.no)), [progress]);
  const lastDone = Math.max(0, ...done);
  const ch = playing ? CHAPTERS.find((c) => c.id === playing)! : null;
  const { mine } = walk(progress);
  const mineBefore = ch ? walk(Object.fromEntries(Object.entries(progress).filter(([id]) => CHAPTERS.find((c) => c.id === id)!.no < ch.no))).mine : mine;

  const mapNo = ch ? ch.no : Math.max(1, lastDone);
  const fills: Record<string, Fill> = ch ? ({ ...mapAt(ch.no, view.revealed), ...(view.revealed ? ch.overlay : {}) } as Record<string, Fill>) : mapAt(mapNo, lastDone > 0);
  const kinds = CHAPTERS.map((c) => c.kind);

  const actions = (
    <>
      <button type="button" className="sc-top" onClick={() => setSheet({ kind: 'tree' })}>
        树
      </button>
      <button type="button" className="sc-top" onClick={() => setSheet({ kind: 'badges' })}>
        徽章
      </button>
    </>
  );

  let panel;
  if (ending) {
    panel = <Ending progress={progress} onBranch={(id) => setSheet({ kind: 'branch', id })} onBack={() => setEnding(false)} />;
  } else if (ch) {
    panel = (
      <ChapterPlay
        key={ch.id}
        chapter={ch}
        mine={mineBefore}
        onView={setView}
        onExit={() => setPlaying(null)}
        onShowTree={() => setSheet({ kind: 'tree' })}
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
        <p className="sc-lead">
          从耶路撒冷到牛津，十八个分裂与改革的节点。每章听各方说理、给主张站队、投下你的一票，再看地图怎么换色、树怎么分枝。
        </p>
        {VOLUMES.map((v) => (
          <section key={v.no} className="sc-vol">
            <h2 className="sc-vol__title">
              卷{v.cn} · {v.title}
            </h2>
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
          {done.size === CHAPTERS.length ? '看结局：你落在哪根枝上' : `看看你现在落在哪（已完成 ${done.size}/${CHAPTERS.length}）`}
        </button>
        {done.size > 0 && (
          <button
            type="button"
            className="sc-btn sc-btn--ghost"
            onClick={() => {
              if (window.confirm('清空所有进度，从头再来？')) setProgress({});
            }}
          >
            清空进度
          </button>
        )}
      </div>
    );
  }

  return (
    <AppShell title="分枝" actions={actions}>
      <div className="sc-app">
        <MapView
          fills={fills}
          highlight={ch ? view.highlight : []}
          pins={ch ? view.pins : []}
          dots={dotsAt(ch ? (view.revealed ? ch.no : ch.no - 1) : lastDone)}
          orders={ordersAt(ch ? (view.revealed ? ch.no : ch.no - 1) : lastDone)}
          focus={ch ? view.focus : []}
          china={ch ? !!ch.china : false}
          you={ch ? { name: BRANCH[view.you].name, color: BRANCH[view.you].color } : done.size ? { name: BRANCH[mine].name, color: BRANCH[mine].color } : null}
          onRegion={(id) => setSheet({ kind: 'region', id })}
        />
        <div className="sc-scroll">{panel}</div>
      </div>
      {sheet && (
        <div className="sc-sheet" role="dialog" aria-modal="true" onClick={() => setSheet(null)}>
          <div className="sc-sheet__panel" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="sc-sheet__close" onClick={() => setSheet(null)} aria-label="关闭">
              ×
            </button>
            {sheet.kind === 'tree' && (
              <>
                <h2 className="sc-title">教派之树</h2>
                <p className="sc-muted">横向是章节 1–{CHAPTERS.length}。没玩到的枝是虚线和问号；圆圈是运动章，菱形是插曲。点枝的名字看介绍。</p>
                <Tree
                  done={ch && view.revealed ? new Set([...done, ch.no]) : done}
                  kinds={kinds}
                  mine={ch && view.revealed ? view.you : done.size ? mine : null}
                  onBranch={(id) => setSheet({ kind: 'branch', id })}
                />
              </>
            )}
            {sheet.kind === 'branch' && (
              <>
                <h2 className="sc-title" style={{ color: BRANCH[sheet.id].color }}>
                  {BRANCH[sheet.id].name}
                </h2>
                <p>{BRANCH[sheet.id].note}</p>
                <p className="sc-muted">今天：{BRANCH[sheet.id].today}</p>
                <button type="button" className="sc-btn" onClick={() => setSheet({ kind: 'tree' })}>
                  回到树
                </button>
              </>
            )}
            {sheet.kind === 'region' && (
              <>
                <h2 className="sc-title">{REGION[sheet.id].name}</h2>
                <p>{REGION[sheet.id].info}</p>
                <p className="sc-muted">此刻：{fillName(fills[sheet.id] ?? 'none')}</p>
              </>
            )}
            {sheet.kind === 'badges' && (
              <>
                <h2 className="sc-title">修会与骑士团</h2>
                <p className="sc-muted">它们不是分裂，是天主教内部的团体。玩到对应章节后解锁，地图上的方框就是它们的据点。</p>
                {ORDERS.map((o) => {
                  const open = done.has(Math.min(...o.places.map((p) => p.from)));
                  return (
                    <div key={o.id} className="sc-card sc-card--order">
                      <div className="sc-card__title">
                        <span className="sc-badge" style={{ color: o.color }}>
                          {o.icon}
                        </span>{' '}
                        {open ? o.name : '？？？'}
                      </div>
                      {open ? (
                        <>
                          <p>
                            {o.founded}。{o.habit}。{o.rule}
                          </p>
                          <p>🍵 {o.story}</p>
                        </>
                      ) : (
                        <p className="sc-muted">第 {Math.min(...o.places.map((p) => p.from))} 章解锁</p>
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
