import { useState } from 'react';
import { createStorage, usePersistentState } from '../../shared/storage';
import { AppShell, Button } from '../../shared/ui';
import { DAYS, EGGS, EPILOGUE, MAX_MEMORY, PROLOGUE, THINGS, verdict, type Chapter, type Thing } from './data';
import { nameChoices, newBoard, newEggs, remembered, runDawn, runNight, TOTAL_DAYS, type Board, type NightReport } from './engine';
import './macondo.css';

const storage = createStorage('macondo');
const byId = Object.fromEntries(THINGS.map((t) => [t.id, t]));
const eggById = Object.fromEntries(EGGS.map((e) => [e.id, e]));

type Phase =
  | { kind: 'prologue'; page: number }
  | { kind: 'dawn'; eggs?: string[] }
  | { kind: 'day' }
  | { kind: 'night'; report: NightReport }
  | { kind: 'epilogue'; page: number }
  | { kind: 'end' };

interface Open {
  id: string;
  choices: string[];
  /** Index of a wrong pick, to show feedback. */
  wrong: number | null;
  /** Eggs unlocked by naming this one. */
  eggs?: string[];
}

function Story({
  chapter,
  step,
  rule,
  onNext,
  nextLabel,
}: {
  chapter: Chapter;
  step?: string;
  rule?: string;
  onNext: () => void;
  nextLabel: string;
}) {
  return (
    <div className="mc-story">
      {step && <p className="mc-story__step">{step}</p>}
      <h2>{chapter.title}</h2>
      {chapter.paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
      {rule && <p className="mc-rule">{rule}</p>}
      <Button variant="primary" className="mc-next" onClick={onNext}>
        {nextLabel}
      </Button>
    </div>
  );
}

function EggBox({ id }: { id: string }) {
  const egg = eggById[id];
  return (
    <div className="mc-egg">
      <p className="mc-egg__title">✨ 彩蛋：{egg.title}</p>
      {egg.paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );
}

const unknownName = (t: Thing) => (t.kind === 'person' ? '一个人' : '一样东西');

function Dots({ memory }: { memory: number }) {
  return (
    <span className="mc-dots" aria-label={`记忆 ${memory}/${MAX_MEMORY}`}>
      {Array.from({ length: MAX_MEMORY }, (_, i) => (
        <i key={i} className={i < memory ? 'on' : ''} />
      ))}
    </span>
  );
}

export function App() {
  const [phase, setPhase] = useState<Phase>({ kind: 'prologue', page: 0 });
  const [board, setBoard] = useState<Board>(newBoard);
  const [day, setDay] = useState(1);
  const [ink, setInk] = useState(DAYS[0].ink);
  const [open, setOpen] = useState<Open | null>(null);
  const [best, setBest] = usePersistentState<number | null>(storage, 'best', null);
  // Eggs found in any game so far.
  const [eggs, setEggs] = usePersistentState<string[]>(storage, 'eggs', []);

  const restart = () => {
    setBoard(newBoard());
    setDay(1);
    setInk(DAYS[0].ink);
    setOpen(null);
    setPhase({ kind: 'dawn' });
  };

  const openThing = (t: Thing) =>
    setOpen({ id: t.id, choices: nameChoices(t, DAYS[day - 1].twoChoices ? 2 : 3), wrong: null });

  const pick = (i: number) => {
    if (!open || ink <= 0) return;
    const thing = byId[open.id];
    setInk((n) => n - 1);
    if (open.choices[i] === thing.name) {
      // Keep the card open: it now shows the name and the story.
      const next: Board = { ...board, [thing.id]: { ...board[thing.id], label: 'fresh' } };
      const found = newEggs(next, day, eggs);
      setBoard(next);
      if (found.length) setEggs([...eggs, ...found]);
      setOpen({ ...open, wrong: null, eggs: found });
    } else {
      setOpen({ ...open, wrong: i });
    }
  };

  const retrace = () => {
    if (!open || ink <= 0) return;
    setInk((n) => n - 1);
    setBoard((b) => ({ ...b, [open.id]: { ...b[open.id], label: 'fresh' } }));
    setOpen(null);
  };

  const endDay = () => {
    const { board: next, report } = runNight(board, day);
    setBoard(next);
    setOpen(null);
    setPhase({ kind: 'night', report });
  };

  const afterNight = () => {
    if (day >= TOTAL_DAYS) {
      const saved = remembered(board);
      if (best === null || saved > best) setBest(saved);
      setPhase({ kind: 'epilogue', page: 0 });
      return;
    }
    const next = runDawn(board, day + 1);
    const found = newEggs(next, day + 1, eggs);
    if (found.length) setEggs([...eggs, ...found]);
    setBoard(next);
    setDay(day + 1);
    setInk(DAYS[day].ink);
    setPhase({ kind: 'dawn', eggs: found });
  };

  const saved = remembered(board);
  let body;

  if (phase.kind === 'prologue') {
    const last = phase.page === PROLOGUE.length - 1;
    body = (
      <Story
        chapter={PROLOGUE[phase.page]}
        step={`序 ${phase.page + 1}/${PROLOGUE.length}`}
        nextLabel={last ? '开始' : '继续'}
        onNext={() => (last ? setPhase({ kind: 'dawn' }) : setPhase({ kind: 'prologue', page: phase.page + 1 }))}
      />
    );
  } else if (phase.kind === 'dawn') {
    body = (
      <>
        {phase.eggs?.map((id) => <EggBox key={id} id={id} />)}
        <Story chapter={DAYS[day - 1]} rule={DAYS[day - 1].rule} nextLabel="天亮了，去贴标签" onNext={() => setPhase({ kind: 'day' })} />
      </>
    );
  } else if (phase.kind === 'night') {
    const { report } = phase;
    // Things not yet named stay anonymous in the report.
    const names = (ids: string[]) => {
      const known = ids.filter((id) => board[id].label !== 'none').map((id) => byId[id].name);
      const people = ids.filter((id) => board[id].label === 'none' && byId[id].kind === 'person').length;
      const things = ids.filter((id) => board[id].label === 'none' && byId[id].kind === 'thing').length;
      if (people) known.push(`${people} 个还没认出的人`);
      if (things) known.push(`${things} 样还没认出的东西`);
      return known.join('、');
    };
    body = (
      <div className="mc-story">
        <h2>第 {day} 夜</h2>
        {report.forgotten.length > 0 && <p>彻底忘了：{names(report.forgotten)}。</p>}
        {report.dimmed.length > 0 && <p>记得更模糊了：{names(report.dimmed)}。</p>}
        {report.faded.length > 0 && <p>标签上的字褪了色：{names(report.faded)}。明天得重新描一遍。</p>}
        {report.forgotten.length + report.dimmed.length + report.faded.length === 0 && <p>这一夜，什么也没有被忘掉。</p>}
        <p className="mc-muted">
          小镇还记得 {saved}/{THINGS.length} 样。
        </p>
        <Button variant="primary" className="mc-next" onClick={afterNight}>
          {day >= TOTAL_DAYS ? '第七天清晨……' : '等天亮'}
        </Button>
      </div>
    );
  } else if (phase.kind === 'epilogue') {
    const last = phase.page === EPILOGUE.length - 1;
    body = (
      <Story
        chapter={EPILOGUE[phase.page]}
        step="尾声"
        nextLabel={last ? '看结果' : '继续'}
        onNext={() => (last ? setPhase({ kind: 'end' }) : setPhase({ kind: 'epilogue', page: phase.page + 1 }))}
      />
    );
  } else if (phase.kind === 'end') {
    const v = verdict(saved, THINGS.length);
    body = (
      <div className="mc-story">
        <p className="mc-story__step">结局</p>
        <h2>{v.title}</h2>
        <p className="mc-score">
          {saved}/{THINGS.length}
        </p>
        <p>{v.text}</p>
        {best !== null && <p className="mc-muted">最好成绩：{best}/{THINGS.length}</p>}
        <h3 className="mc-eggs__head">
          彩蛋 {eggs.length}/{EGGS.length}
        </h3>
        <div className="mc-eggs">
          {EGGS.map((e) =>
            eggs.includes(e.id) ? (
              <details key={e.id} className="mc-egg">
                <summary className="mc-egg__title">✨ {e.title}</summary>
                {e.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </details>
            ) : (
              <p key={e.id} className="mc-egg mc-egg--locked">
                🔒 {e.hint}
              </p>
            ),
          )}
        </div>
        <div className="mc-grid mc-grid--small">
          {THINGS.map((t) => (
            <button key={t.id} className={`mc-tile ${board[t.id].memory === 0 ? 'is-lost' : ''}`} onClick={() => openThing(t)}>
              <span className="mc-tile__emoji">{t.emoji}</span>
              <span className="mc-tile__name">{t.name}</span>
            </button>
          ))}
        </div>
        <p className="mc-muted">点任何一样，可以再看它在书里的故事。</p>
        <Button variant="primary" className="mc-next" onClick={restart}>
          再来一次
        </Button>
      </div>
    );
  } else {
    body = (
      <>
        <div className="mc-status">
          <span>
            第 {day}/{TOTAL_DAYS} 天
          </span>
          <span aria-label={`墨水 ${ink}`}>墨水 {'💧'.repeat(ink) || '用完了'}</span>
        </div>
        <p className="mc-rule">{DAYS[day - 1].rule}</p>
        <div className="mc-grid">
          {THINGS.map((t) => {
            const s = board[t.id];
            const lost = s.memory === 0;
            const known = s.label !== 'none';
            return (
              <button
                key={t.id}
                className={`mc-tile mem-${s.memory} ${lost ? 'is-lost' : ''} label-${s.label}`}
                onClick={() => openThing(t)}
              >
                <span className="mc-tile__emoji">{lost ? '❓' : known ? t.emoji : '🌫️'}</span>
                <span className="mc-tile__name">{lost ? '认不出了' : known ? t.name : unknownName(t)}</span>
                {!lost && <Dots memory={s.memory} />}
                {s.label === 'fresh' && !lost && <span className="mc-tag">已贴</span>}
                {s.label === 'faded' && !lost && <span className="mc-tag mc-tag--faded">褪色</span>}
              </button>
            );
          })}
        </div>
        <Button variant="primary" className="mc-next mc-endday" onClick={endDay}>
          {ink > 0 ? `结束这一天（还剩 ${ink} 滴墨水）` : '天黑了，结束这一天'}
        </Button>
      </>
    );
  }

  const openThingData = open ? byId[open.id] : null;
  const openState = open ? board[open.id] : null;
  const playing = phase.kind === 'day';
  // Named things show their story; at the end everything is revealed.
  const revealed = !!openState && (!playing || openState.label !== 'none');

  return (
    <AppShell title="失眠症小镇">
      <div className="mc">{body}</div>
      {open && openThingData && openState && (
        <div className="mc-overlay" onClick={() => setOpen(null)}>
          <div className="mc-card" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            {revealed ? (
              <>
                <div className="mc-card__head">
                  <span className="mc-card__emoji">{openThingData.emoji}</span>
                  <h3>{openThingData.name}</h3>
                </div>
                {playing && <p className="mc-label">“{openThingData.label}”</p>}
                <p className="mc-card__kicker">在书里</p>
                <p>{openThingData.story}</p>
                {open.eggs?.map((id) => <EggBox key={id} id={id} />)}
              </>
            ) : (
              <>
                <div className="mc-card__head">
                  <span className="mc-card__emoji">{openState.memory === 0 ? '❓' : '🌫️'}</span>
                  <h3>{openState.memory === 0 ? '认不出了' : `${unknownName(openThingData)}，名字想不起来了`}</h3>
                </div>
                <p className="mc-card__kicker">你还记得的特征</p>
                <ul className="mc-clues">
                  {openThingData.clues.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </>
            )}

            {playing && openState.memory === 0 && <p className="mc-muted">镇上已经没人记得它了。只能等梅尔基亚德斯。</p>}
            {playing && openState.memory > 0 && openState.label === 'faded' && (
              <Button variant="primary" className="mc-choice" disabled={ink <= 0} onClick={retrace}>
                {ink > 0 ? '用一滴墨水把标签重新描清楚' : '今天墨水用完了'}
              </Button>
            )}
            {playing && openState.memory > 0 && openState.label === 'none' && (
              <>
                <p className="mc-card__kicker">{openThingData.kind === 'person' ? '这是谁？' : '这是什么？'}{ink > 0 ? '（写一次花一滴墨水）' : ''}</p>
                {open.choices.map((c, i) => (
                  <button
                    key={c}
                    className={`mc-choice ${open.wrong === i ? 'is-wrong' : ''}`}
                    disabled={ink <= 0 || open.wrong === i}
                    onClick={() => pick(i)}
                  >
                    {c}
                  </button>
                ))}
                {open.wrong !== null && <p className="mc-warn">不对，这滴墨水白费了。再读读特征？</p>}
                {ink <= 0 && <p className="mc-muted">今天墨水用完了，明天再来。</p>}
              </>
            )}
            <Button className="mc-close" onClick={() => setOpen(null)}>
              关闭
            </Button>
          </div>
        </div>
      )}
    </AppShell>
  );
}
