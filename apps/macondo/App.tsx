import { useState } from 'react';
import { makeT, useLang, type Lang } from '../../shared/i18n';
import { createStorage, usePersistentState } from '../../shared/storage';
import { AppShell, Button } from '../../shared/ui';
import { DAYS, MAX_MEMORY, type Chapter, type Egg, type Thing } from './data';
import { contentFor } from './data-en';
import { nameChoices, newBoard, newEggs, remembered, runDawn, runNight, TOTAL_DAYS, type Board, type NightReport } from './engine';
import './macondo.css';

const storage = createStorage('macondo');

const strings = {
  title: { zh: '失眠症小镇', en: 'Insomnia Town' },
  switchLang: { zh: 'EN', en: '中文' },
  egg: { zh: '彩蛋：', en: 'Easter egg: ' },
  somePerson: { zh: '一个人', en: 'Someone' },
  someThing: { zh: '一样东西', en: 'Something' },
  memory: { zh: '记忆 {a}/{b}', en: 'Memory {a}/{b}' },
  prologueStep: { zh: '序 {a}/{b}', en: 'Prologue {a}/{b}' },
  start: { zh: '开始', en: 'Start' },
  hook: {
    zh: '《百年孤独》里的马孔多染上了失眠症，人们正在忘掉每样东西的名字。凭特征认出它们，趁忘光之前贴上标签。',
    en: 'Macondo, from One Hundred Years of Solitude, has caught the insomnia plague and is forgetting the name of everything. Work out what each thing is and label it before it is gone.',
  },
  story: { zh: '先看故事', en: 'Read the story first' },
  skip: { zh: '跳过故事', en: 'Skip the story' },
  coachOpen: { zh: '👆 点开一团雾，读特征，猜它是什么', en: '👆 Tap a patch of fog, read its features, guess what it is' },
  coachMore: {
    zh: '贴上标签的今晚不会被忘。墨水用完就结束这一天',
    en: 'Labelled ones are safe tonight. When the ink is gone, end the day',
  },
  continue: { zh: '继续', en: 'Continue' },
  toDay: { zh: '天亮了，去贴标签', en: 'Morning: go write labels' },
  unknownPeople: { zh: '{n} 个还没认出的人', en: '{n} unrecognised {people}' },
  unknownThings: { zh: '{n} 样还没认出的东西', en: '{n} unrecognised {things}' },
  listSep: { zh: '、', en: ', ' },
  night: { zh: '第 {n} 夜', en: 'Night {n}' },
  forgotten: { zh: '彻底忘了：{list}。', en: 'Forgotten for good: {list}.' },
  dimmed: { zh: '记得更模糊了：{list}。', en: 'Now even blurrier: {list}.' },
  faded: { zh: '标签上的字褪了色：{list}。明天得重新描一遍。', en: 'Labels faded: {list}. They need retracing tomorrow.' },
  quietNight: { zh: '这一夜，什么也没有被忘掉。', en: 'Nothing was forgotten tonight.' },
  remembers: { zh: '小镇还记得 {a}/{b} 样。', en: 'The town still remembers {a}/{b}.' },
  seventh: { zh: '第七天清晨……', en: 'The seventh morning…' },
  waitDawn: { zh: '等天亮', en: 'Wait for dawn' },
  epilogue: { zh: '尾声', en: 'Epilogue' },
  seeResult: { zh: '看结果', en: 'See the result' },
  ending: { zh: '结局', en: 'Ending' },
  best: { zh: '最好成绩：{a}/{b}', en: 'Best: {a}/{b}' },
  eggs: { zh: '彩蛋 {a}/{b}', en: 'Easter eggs {a}/{b}' },
  reread: { zh: '点任何一样，可以再看它在书里的故事。', en: 'Tap anything to read its story in the book again.' },
  again: { zh: '再来一次', en: 'Play again' },
  day: { zh: '第 {a}/{b} 天', en: 'Day {a}/{b}' },
  ink: { zh: '墨水', en: 'Ink' },
  inkOut: { zh: '用完了', en: 'none left' },
  lost: { zh: '认不出了', en: 'Unrecognisable' },
  labelled: { zh: '已贴', en: 'Labelled' },
  fadedTag: { zh: '褪色', en: 'Faded' },
  endDay: { zh: '结束这一天（还剩 {n} 滴墨水）', en: 'End the day ({n} ink left)' },
  endDayDark: { zh: '天黑了，结束这一天', en: 'Night falls: end the day' },
  inBook: { zh: '在书里', en: 'In the book' },
  cantRecall: { zh: '{who}，名字想不起来了', en: '{who}, but the name won’t come' },
  features: { zh: '你还记得的特征', en: 'What you still remember' },
  nobody: { zh: '镇上已经没人记得它了。只能等梅尔基亚德斯。', en: 'Nobody in town remembers it any more. Only Melquíades can help now.' },
  retrace: { zh: '用一滴墨水把标签重新描清楚', en: 'Retrace the label with a drop of ink' },
  inkGone: { zh: '今天墨水用完了', en: 'No ink left today' },
  who: { zh: '这是谁？', en: 'Who is this?' },
  what: { zh: '这是什么？', en: 'What is this?' },
  costs: { zh: '（写一次花一滴墨水）', en: ' (each try costs a drop of ink)' },
  wrong: { zh: '不对，这滴墨水白费了。再读读特征？', en: 'Wrong, that drop of ink is wasted. Read the features again?' },
  inkTomorrow: { zh: '今天墨水用完了，明天再来。', en: 'No ink left today. Come back tomorrow.' },
  close: { zh: '关闭', en: 'Close' },
};

type T = (key: keyof typeof strings, vars?: Record<string, string | number>) => string;

function useT(lang: Lang): T {
  const t = makeT(strings, lang);
  return (key, vars) => t(key).replace(/\{(\w+)\}/g, (_, k: string) => String(vars?.[k] ?? ''));
}

type Phase =
  | { kind: 'cover' }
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
  onSkip,
  skipLabel,
}: {
  chapter: Chapter;
  step?: string;
  rule?: string;
  onNext: () => void;
  nextLabel: string;
  onSkip?: () => void;
  skipLabel?: string;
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
      {onSkip && (
        <Button variant="ghost" className="mc-next" onClick={onSkip}>
          {skipLabel}
        </Button>
      )}
    </div>
  );
}

/** The full rules, folded: the cover and the first day only show what is needed next. */
function HowTo({ chapter }: { chapter: Chapter }) {
  return (
    <details className="mc-howto">
      <summary>{chapter.title}</summary>
      {chapter.paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </details>
  );
}

function EggBox({ egg, t }: { egg: Egg; t: T }) {
  return (
    <div className="mc-egg">
      <p className="mc-egg__title">
        ✨ {t('egg')}
        {egg.title}
      </p>
      {egg.paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );
}

function Dots({ memory, t }: { memory: number; t: T }) {
  return (
    <span className="mc-dots" aria-label={t('memory', { a: memory, b: MAX_MEMORY })}>
      {Array.from({ length: MAX_MEMORY }, (_, i) => (
        <i key={i} className={i < memory ? 'on' : ''} />
      ))}
    </span>
  );
}

export function App() {
  const [phase, setPhase] = useState<Phase>({ kind: 'cover' });
  const [board, setBoard] = useState<Board>(newBoard);
  const [day, setDay] = useState(1);
  const [ink, setInk] = useState(DAYS[0].ink);
  const [open, setOpen] = useState<Open | null>(null);
  const [best, setBest] = usePersistentState<number | null>(storage, 'best', null);
  // Eggs found in any game so far.
  const [eggs, setEggs] = usePersistentState<string[]>(storage, 'eggs', []);
  const [lang, setLang] = useLang();
  const t = useT(lang);
  const { things: THINGS, prologue: PROLOGUE, days: DAYS_TEXT, epilogue: EPILOGUE, eggs: EGGS, verdict } = contentFor(lang);
  const byId = Object.fromEntries(THINGS.map((x) => [x.id, x]));
  const eggById = Object.fromEntries(EGGS.map((e) => [e.id, e]));
  const unknownName = (x: Thing) => (x.kind === 'person' ? t('somePerson') : t('someThing'));

  const restart = () => {
    setBoard(newBoard());
    setDay(1);
    setInk(DAYS[0].ink);
    setOpen(null);
    setPhase({ kind: 'dawn' });
  };

  const openThing = (x: Thing) =>
    setOpen({ id: x.id, choices: nameChoices(x, DAYS[day - 1].twoChoices ? 2 : 3), wrong: null });

  const pick = (i: number) => {
    if (!open || ink <= 0) return;
    const thing = byId[open.id];
    setInk((n) => n - 1);
    if (open.choices[i] === thing.id) {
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

  // The prologue's last chapter is the rules; the ones before it tell the story.
  const howTo = PROLOGUE[PROLOGUE.length - 1];
  const storyPages = PROLOGUE.length - 1;
  const named = Object.values(board).some((s) => s.label !== 'none');

  if (phase.kind === 'cover') {
    body = (
      <div className="mc-story">
        <div className="mc-cover" aria-hidden="true">
          🌫️ → 🏷️
        </div>
        <p>{t('hook')}</p>
        <Button variant="primary" className="mc-next" onClick={() => setPhase({ kind: 'dawn' })}>
          {t('start')}
        </Button>
        <Button className="mc-next" onClick={() => setPhase({ kind: 'prologue', page: 0 })}>
          {t('story')}
        </Button>
        <HowTo chapter={howTo} />
      </div>
    );
  } else if (phase.kind === 'prologue') {
    const last = phase.page === storyPages - 1;
    body = (
      <Story
        chapter={PROLOGUE[phase.page]}
        step={t('prologueStep', { a: phase.page + 1, b: storyPages })}
        nextLabel={last ? t('start') : t('continue')}
        onNext={() => (last ? setPhase({ kind: 'dawn' }) : setPhase({ kind: 'prologue', page: phase.page + 1 }))}
        onSkip={last ? undefined : () => setPhase({ kind: 'dawn' })}
        skipLabel={t('skip')}
      />
    );
  } else if (phase.kind === 'dawn') {
    body = (
      <>
        {phase.eggs?.map((id) => <EggBox key={id} egg={eggById[id]} t={t} />)}
        <Story chapter={DAYS_TEXT[day - 1]} rule={DAYS_TEXT[day - 1].rule} nextLabel={t('toDay')} onNext={() => setPhase({ kind: 'day' })} />
      </>
    );
  } else if (phase.kind === 'night') {
    const { report } = phase;
    // Things not yet named stay anonymous in the report.
    const names = (ids: string[]) => {
      const known = ids.filter((id) => board[id].label !== 'none').map((id) => byId[id].name);
      const people = ids.filter((id) => board[id].label === 'none' && byId[id].kind === 'person').length;
      const things = ids.filter((id) => board[id].label === 'none' && byId[id].kind === 'thing').length;
      if (people) known.push(t('unknownPeople', { n: people, people: people === 1 ? 'person' : 'people' }));
      if (things) known.push(t('unknownThings', { n: things, things: things === 1 ? 'thing' : 'things' }));
      return known.join(t('listSep'));
    };
    body = (
      <div className="mc-story">
        <h2>{t('night', { n: day })}</h2>
        {report.forgotten.length > 0 && <p>{t('forgotten', { list: names(report.forgotten) })}</p>}
        {report.dimmed.length > 0 && <p>{t('dimmed', { list: names(report.dimmed) })}</p>}
        {report.faded.length > 0 && <p>{t('faded', { list: names(report.faded) })}</p>}
        {report.forgotten.length + report.dimmed.length + report.faded.length === 0 && <p>{t('quietNight')}</p>}
        <p className="mc-muted">{t('remembers', { a: saved, b: THINGS.length })}</p>
        <Button variant="primary" className="mc-next" onClick={afterNight}>
          {day >= TOTAL_DAYS ? t('seventh') : t('waitDawn')}
        </Button>
      </div>
    );
  } else if (phase.kind === 'epilogue') {
    const last = phase.page === EPILOGUE.length - 1;
    body = (
      <Story
        chapter={EPILOGUE[phase.page]}
        step={t('epilogue')}
        nextLabel={last ? t('seeResult') : t('continue')}
        onNext={() => (last ? setPhase({ kind: 'end' }) : setPhase({ kind: 'epilogue', page: phase.page + 1 }))}
      />
    );
  } else if (phase.kind === 'end') {
    const v = verdict(saved, THINGS.length);
    body = (
      <div className="mc-story">
        <p className="mc-story__step">{t('ending')}</p>
        <h2>{v.title}</h2>
        <p className="mc-score">
          {saved}/{THINGS.length}
        </p>
        <p>{v.text}</p>
        {best !== null && <p className="mc-muted">{t('best', { a: best, b: THINGS.length })}</p>}
        <h3 className="mc-eggs__head">{t('eggs', { a: eggs.length, b: EGGS.length })}</h3>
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
          {THINGS.map((x) => (
            <button key={x.id} className={`mc-tile ${board[x.id].memory === 0 ? 'is-lost' : ''}`} onClick={() => openThing(x)}>
              <span className="mc-tile__emoji">{x.emoji}</span>
              <span className="mc-tile__name">{x.name}</span>
            </button>
          ))}
        </div>
        <p className="mc-muted">{t('reread')}</p>
        <Button variant="primary" className="mc-next" onClick={restart}>
          {t('again')}
        </Button>
      </div>
    );
  } else {
    body = (
      <>
        <div className="mc-status">
          <span>{t('day', { a: day, b: TOTAL_DAYS })}</span>
          <span aria-label={`${t('ink')} ${ink}`}>
            {t('ink')} {'💧'.repeat(ink) || t('inkOut')}
          </span>
        </div>
        <p className="mc-rule">{DAYS_TEXT[day - 1].rule}</p>
        {day === 1 && (
          <p className="mc-coach" role="status">
            {named ? t('coachMore') : t('coachOpen')}
          </p>
        )}
        <div className="mc-grid">
          {THINGS.map((x) => {
            const s = board[x.id];
            const lost = s.memory === 0;
            const known = s.label !== 'none';
            return (
              <button
                key={x.id}
                className={`mc-tile mem-${s.memory} ${lost ? 'is-lost' : ''} label-${s.label}`}
                onClick={() => openThing(x)}
              >
                <span className="mc-tile__emoji">{lost ? '❓' : known ? x.emoji : '🌫️'}</span>
                <span className="mc-tile__name">{lost ? t('lost') : known ? x.name : unknownName(x)}</span>
                {!lost && <Dots memory={s.memory} t={t} />}
                {s.label === 'fresh' && !lost && <span className="mc-tag">{t('labelled')}</span>}
                {s.label === 'faded' && !lost && <span className="mc-tag mc-tag--faded">{t('fadedTag')}</span>}
              </button>
            );
          })}
        </div>
        <Button variant="primary" className="mc-next mc-endday" onClick={endDay}>
          {ink > 0 ? t('endDay', { n: ink }) : t('endDayDark')}
        </Button>
        <HowTo chapter={howTo} />
      </>
    );
  }

  const openThingData = open ? byId[open.id] : null;
  const openState = open ? board[open.id] : null;
  const playing = phase.kind === 'day';
  // Named things show their story; at the end everything is revealed.
  const revealed = !!openState && (!playing || openState.label !== 'none');

  return (
    <AppShell
      title={t('title')}
      actions={
        phase.kind !== 'day' && (
          <Button variant="ghost" onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')} aria-label="language">
            {t('switchLang')}
          </Button>
        )
      }
    >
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
                <p className="mc-card__kicker">{t('inBook')}</p>
                <p>{openThingData.story}</p>
                {open.eggs?.map((id) => <EggBox key={id} egg={eggById[id]} t={t} />)}
              </>
            ) : (
              <>
                <div className="mc-card__head">
                  <span className="mc-card__emoji">{openState.memory === 0 ? '❓' : '🌫️'}</span>
                  <h3>{openState.memory === 0 ? t('lost') : t('cantRecall', { who: unknownName(openThingData) })}</h3>
                </div>
                <p className="mc-card__kicker">{t('features')}</p>
                <ul className="mc-clues">
                  {openThingData.clues.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </>
            )}

            {playing && openState.memory === 0 && <p className="mc-muted">{t('nobody')}</p>}
            {playing && openState.memory > 0 && openState.label === 'faded' && (
              <Button variant="primary" className="mc-choice" disabled={ink <= 0} onClick={retrace}>
                {ink > 0 ? t('retrace') : t('inkGone')}
              </Button>
            )}
            {playing && openState.memory > 0 && openState.label === 'none' && (
              <>
                <p className="mc-card__kicker">
                  {openThingData.kind === 'person' ? t('who') : t('what')}
                  {ink > 0 ? t('costs') : ''}
                </p>
                {open.choices.map((c, i) => (
                  <button
                    key={c}
                    className={`mc-choice ${open.wrong === i ? 'is-wrong' : ''}`}
                    disabled={ink <= 0 || open.wrong === i}
                    onClick={() => pick(i)}
                  >
                    {byId[c].name}
                  </button>
                ))}
                {open.wrong !== null && <p className="mc-warn">{t('wrong')}</p>}
                {ink <= 0 && <p className="mc-muted">{t('inkTomorrow')}</p>}
              </>
            )}
            <Button className="mc-close" onClick={() => setOpen(null)}>
              {t('close')}
            </Button>
          </div>
        </div>
      )}
    </AppShell>
  );
}
