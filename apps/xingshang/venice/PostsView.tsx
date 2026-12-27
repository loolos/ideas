import { tx } from '../../../shared/i18n';
import { Fragment, useEffect, useRef, useState } from 'react';
import type { AppStorage } from '../../../shared/storage';
import { CALM_EASE, CREW, DEEP_LOAD, DEEP_STEP, HARD, KIND_NAME, KIND_STAT, PORTS, POSTS, REST_FROM, STAT_NAME, STAT_POST, type CrewId, type Kind, type Post, POST_TIMES } from './data';
import { assign, boosts, canPost, draftTest, expBonus, hardness, hiddenKinds, mainRisks, maxPosted, mustRest, outlook, plan, postOf, postsOpen, range, total, voyageCards, type Draft, type Forecast, type Game } from './engine';
import { GoodStory } from '../GoodStory';
import { useGuides } from '../guides';
import { postsGuides } from './guides';
import { POST_HEADS, POST_STORIES } from './stories';
import { CrewAbout } from './CrewAbout';
import { Face, HardTag, StatLine } from './parts';

const postName = (id: Post) => POSTS.find((p) => p.id === id)!.name;
const MARK = { safe: '✓', likely: '○', even: '?', risky: '△', lost: '✕' } as const;
const LOOK = { safe: tx('稳过', 'Safe'), likely: tx('较稳', 'Likely'), even: tx('看运气', 'Even odds'), risky: tx('很悬', 'Unlikely'), lost: tx('过不了', 'Will fail') } as const;

/** What to do about a calm or a leak, which no post guards against: sail with room to spare. */
function calmTip(game: Game, f: Forecast) {
  const load = plan(game);
  const less = Math.ceil((range(game, f, load)[1] - total(game, f.kind)) / CALM_EASE);
  const crew = STAT_NAME[KIND_STAT[f.kind]];
  if (less > 0 && less <= load.used) return tx(`看全船${crew}。船越空越好过，少装 ${less} 份就稳过。`, `Uses the whole crew’s ${crew}. An emptier ship copes better: load ${less} less to be safe.`);
  return less > 0 ? tx(`看全船${crew}。船越空越好过。`, `Uses the whole crew’s ${crew}. An emptier ship copes better.`) : tx(`看全船${crew}，没有岗位能帮忙`, `Uses the whole crew’s ${crew}; no post can help`);
}

function ForecastChip({ game, f }: { game: Game; f: Forecast }) {
  if (f.hidden) {
    const likely = mainRisks(game.trip, game.at, game.to!);
    return (
      <div className="xv-fore xv-fore--hidden">
        <span className="xv-fore__kind">{tx('？ 没探到', '? Unknown')}</span>
        <span className="xv-fore__need">{tx(<>多半是{likely.map((k) => KIND_NAME[k]).join('、')}</>, <>probably {likely.map((k) => KIND_NAME[k]).join(', ')}</>)}</span>
      </div>
    );
  }
  const look = outlook(game, f);
  const level = hardness(game, game.to!)[f.kind];
  return (
    <div className={`xv-fore${f.kind === 'calm' ? ' xv-fore--wide' : ''} xv-fore--${look}`}>
      <span className="xv-fore__kind">
        {KIND_NAME[f.kind]} · {LOOK[look]}
        {level && <HardTag level={level} />}
      </span>
      <span className="xv-fore__need">
        {f.kind === 'calm' ? calmTip(game, f) : tx(`看全船${STAT_NAME[KIND_STAT[f.kind]]}，没有岗位能帮忙`, `Uses the whole crew’s ${STAT_NAME[KIND_STAT[f.kind]]}; no post can help`)}
      </span>
    </div>
  );
}

/** A forecast as one line right under the post that guards against it. */
function PostRisk({ game, f }: { game: Game; f: Forecast }) {
  const look = outlook(game, f);
  return (
    <span className={`xv-risk xv-risk--${look}`}>
      {KIND_NAME[f.kind]} <span aria-hidden>{MARK[look]}</span> {LOOK[look]}
    </span>
  );
}

/** The shallow-harbour test a heavy ship faces at the end of the trip. */
function DraftChip({ d, load }: { d: Draft; load: number }) {
  // Below DEEP_LOAD there is no test at all.
  const less = Math.min(Math.ceil((d.range[1] - d.total) / DEEP_STEP), load - DEEP_LOAD + 1);
  return (
    <div className={`xv-fore xv-fore--wide xv-fore--${d.look}`}>
      <span className="xv-fore__kind">{tx(<>进港吃水 · {LOOK[d.look]}</>, <>Shallow harbour · {LOOK[d.look]}</>)}</span>
      <span className="xv-fore__need">
        {d.shoal.stats.map((s) => `${POSTS.find((p) => p.id === STAT_POST[s])!.name}${tx('', ' ')}${STAT_NAME[s]}×${POST_TIMES}`).join(tx('，', ', '))}{tx('。', '. ')}{d.look !== 'safe' && tx(`少装 ${less} 份就稳过。`, `Load ${less} less to be safe.`)}
      </span>
    </div>
  );
}

/** What the post does in the rules, then the history behind it. */
function PostAbout({ game, post }: { game: Game; post: Post }) {
  const p = POSTS.find((x) => x.id === post)!;
  const c = game.posts[post];
  const stat = STAT_NAME[p.stat];
  const kind = KIND_NAME[post];
  const bonus = c ? expBonus(game, c, post) : 0;
  return (
    <div className="xs-good xv-about" id="xv-post-about">
      <div className="xv-about__rule">
        <b>{tx(<>
          {p.name}：对抗{kind}时，{stat}×{POST_TIMES}
        </>, <>{p.name}: against {kind}, {stat} ×{POST_TIMES}</>)}</b>
        <span>{tx(<>遇到{kind}，全船{stat}相加，在这个岗位上的人{stat}×{POST_TIMES}。遇到别的风险没有加成。</>, <>Against {kind}, the whole crew’s {stat} is added up, and the person at this post counts ×{POST_TIMES}. No bonus against other risks.</>)}</span>
        <span>{tx(<>
          全船{stat} {total(game, post, {})}，
          {c ? (
            <>
              {CREW[c].name}在岗{bonus > 0 && `（熟练 +${bonus}）`}，{kind}合计 <b>{total(game, post)}</b>
            </>
          ) : (
            `现在空着，没人×${POST_TIMES}`
          )}
          。
        </>, <>Whole crew’s {stat} {total(game, post, {})};{' '}
          {c ? (
            <>
              with {CREW[c].name} at the post{bonus > 0 && ` (practice +${bonus})`}, {kind} total <b>{total(game, post)}</b>
            </>
          ) : (
            `empty now, so no one counts ×${POST_TIMES}`
          )}
          .</>)}</span>
      </div>
      <GoodStory story={POST_STORIES[post]} heads={POST_HEADS} />
    </div>
  );
}

const RANK = { lost: 0, risky: 1, even: 2, likely: 3, safe: 4 } as const;

/**
 * The posting to teach with: the one that visibly turns a forecast for the better.
 * Undefined when nothing would change, as when everything is safe already.
 */
function lesson(game: Game): { who: CrewId; post: Post; kind: Kind; from: keyof typeof LOOK; to: keyof typeof LOOK } | undefined {
  let best: ReturnType<typeof lesson>;
  for (const f of voyageCards(game, game.to!)) {
    const post = postsOpen(game.trip).find((p) => p.id === f.kind);
    if (f.hidden || !post) continue;
    const who = game.team.filter((c) => canPost(game, c)).reduce<CrewId | undefined>((a, c) => (!a || game.stats[c][post.stat] > game.stats[a][post.stat] ? c : a), undefined);
    if (!who) continue;
    const from = outlook(game, f, {});
    const to = outlook(game, f, { [post.id]: who });
    if (RANK[to] > RANK[from] && (!best || RANK[to] > RANK[best.to])) best = { who, post: post.id, kind: f.kind, from, to };
  }
  return best;
}

export function PostsView({ game, storage, onChange, onBack, onSail }: { game: Game; storage: AppStorage; onChange: (g: Game) => void; onBack: () => void; onSail: () => void }) {
  const [sel, setSel] = useState<CrewId | null>(null);
  const [hint, setHint] = useState('');
  const [about, setAbout] = useState<Post | null>(null);
  const [person, setPerson] = useState<CrewId | null>(null);
  // The open panel takes a full row, right under the row its card is in.
  const openAt = person ? game.team.indexOf(person) : -1;
  const panelAfter = openAt < 0 ? -1 : Math.min(game.team.length - 1, openAt - (openAt % 3) + 2);
  const open = postsOpen(game.trip);
  const max = maxPosted(game.trip);
  const n = Object.keys(game.posts).length;
  const list = voyageCards(game, game.to!);
  // What no open post guards against, or nobody knows yet, stays above the ship.
  const hard = hardness(game, game.to!);
  const unseen = hiddenKinds(game, game.to!);
  const loose = list.filter((f) => f.hidden || !open.some((p) => p.id === f.kind));
  const draft = draftTest(game, game.to!, plan(game).used);
  const helped = boosts(game);
  const guide = useGuides(storage, postsGuides({
    trip: game.trip,
    draft: !!draft,
    calm: list.some((f) => !f.hidden && f.kind === 'calm'),
    example: tx(`卢卡体力 ${game.stats.luka.body}，让他当水手长，体力合计就从 ${total(game, 'bos', {})} 变成 ${total(game, 'bos', { bos: 'luka' })}。`, `Luka has Strength ${game.stats.luka.body}. As Bosun he lifts the total from ${total(game, 'bos', {})} to ${total(game, 'bos', { bos: 'luka' })}.`),
  }));

  // The first time, light up one part of the screen after another: a person, a post, the forecast.
  const [placed, setPlaced] = useState<Post | null>(null);
  const step = guide.tour !== 'v-posts' ? 0 : placed ? 3 : sel ? 2 : 1;
  const [teach] = useState(() => lesson(game));
  const tip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (step) tip.current?.scrollIntoView({ block: step === 2 ? 'end' : 'center' });
  }, [step]);
  const lit = (at: number, cls: string) => (step === at ? `${cls} xs-lit${teach ? ' xs-lit--one' : ''}` : cls);
  const useful = [...list.filter((f) => !f.hidden).map((f) => KIND_STAT[f.kind]), ...unseen.map((k) => KIND_STAT[k]), ...(draft?.shoal.stats ?? [])];
  const doneTour = (off = false) => {
    guide.finish('v-posts', off);
    setPlaced(null);
  };

  const tapHand = (c: CrewId) => {
    if (game.weak.includes(c)) {
      setSel(null);
      return setHint(tx(`${CREW[c].name}还没养好，这趟不能上岗，只当水手，能力各 −1。`, `${CREW[c].name} hasn’t recovered: no post this trip, sailor only, all abilities −1.`));
    }
    if (mustRest(game, c)) {
      setSel(null);
      return setHint(tx(`${CREW[c].name}连着上岗两趟，这趟歇着，只当水手。`, `${CREW[c].name} was on duty two trips running and rests this trip as a sailor.`));
    }
    setSel(sel === c ? null : c);
    setHint('');
  };
  const tapPost = (p: Post) => {
    const holder = game.posts[p];
    if (sel && holder !== sel) {
      const posts = assign(game, p, sel);
      if (!posts) return setHint(tx(`最多派 ${max} 个人上岗，先撤下一个。`, `At most ${max} people on duty. Take someone off first.`));
      onChange({ ...game, posts });
      setSel(null);
      if (step) setPlaced(p);
      return setHint('');
    }
    if (holder) {
      const posts = { ...game.posts };
      delete posts[p];
      onChange({ ...game, posts });
      setSel(null);
      return setHint(tx(`${CREW[holder].name}回去当水手了。`, `${CREW[holder].name} is back among the sailors.`));
    }
    setHint(tx('先点下面的一个人，再点岗位。', 'Tap a person below first, then a post.'));
  };

  return (
    <div className="xs-page xv-posts">
      {guide.node}
      {step > 0 && <div className="xs-scrim" aria-hidden />}
      <div className="xv-head">
        <button type="button" className="xs-btn xs-btn--small" onClick={onBack}>{tx('← 换目的地', '← Change port')}</button>
        <b>
          {PORTS[game.at].name} → {PORTS[game.to!].name}
        </b>
      </div>
      {(loose.length > 0 || draft) && (
        <div className="xv-fores" aria-label={tx("没有岗位能防，或没探到的事", 'Risks no post covers, or not yet known')}>
          {loose.map((f, i) => (
            <ForecastChip key={i} game={game} f={f} />
          ))}
          {draft && <DraftChip d={draft} load={plan(game).used} />}
        </div>
      )}
      {helped.length > 0 && (
        <ul className="xv-boosts">
          {helped.map((b, i) => (
            <li key={i}>
              <b>{b.maybe ? tx(`✓ 万一有${KIND_NAME[b.kind]}，也稳过`, `✓ ${KIND_NAME[b.kind]}, if it comes: safe`) : tx(`✓ ${KIND_NAME[b.kind]}稳过${b.free && list.filter((f) => !f.hidden && f.kind === b.kind).length > 1 ? '一次' : ''}`, `✓ ${KIND_NAME[b.kind]}: safe${b.free && list.filter((f) => !f.hidden && f.kind === b.kind).length > 1 ? ' once' : ''}`)}</b>
              {tx(`：多亏${b.why}${b.free ? '，不用派人' : ''}`, `, thanks to ${b.why}${b.free ? '. No one needed' : ''}`)}
            </li>
          ))}
        </ul>
      )}
      {placed && step === 3 && (
        <div ref={tip} className="xs-tip" role="status">
          <span>{tx(<>
            <b>{CREW[game.posts[placed]!].name}</b>当{postName(placed)}，
            {teach && teach.post === placed && teach.who === game.posts[placed] ? (
              <>
                {KIND_NAME[placed]}从「{LOOK[teach.from]}」变成<b className="xs-ok">「{LOOK[teach.to]}」</b>。
              </>
            ) : list.some((f) => !f.hidden && f.kind === placed) ? (
              `遇到${KIND_NAME[placed]}，${STAT_NAME[KIND_STAT[placed]]}×${POST_TIMES}。`
            ) : (
              `可这趟没有${KIND_NAME[placed]}，帮不上忙。${teach ? `再派${CREW[teach.who].name}当${postName(teach.post)}试试。` : ''}`
            )}
            {n < max && !(teach && teach.post !== placed) && `还能再派 ${max - n} 人。`}
          </>, <><b>{CREW[game.posts[placed]!].name}</b> is {postName(placed)}.{' '}
            {teach && teach.post === placed && teach.who === game.posts[placed] ? (
              <>
                {KIND_NAME[placed]} goes from “{LOOK[teach.from]}” to <b className="xs-ok">“{LOOK[teach.to]}”</b>.
              </>
            ) : list.some((f) => !f.hidden && f.kind === placed) ? (
              `Against ${KIND_NAME[placed]}, ${STAT_NAME[KIND_STAT[placed]]} ×${POST_TIMES}.`
            ) : (
              `But there is no ${KIND_NAME[placed]} this trip, so it doesn’t help. ${teach ? `Try ${CREW[teach.who].name} as ${postName(teach.post)}.` : ''}`
            )}{' '}
            {n < max && !(teach && teach.post !== placed) && `You can post ${max - n} more.`}</>)}</span>
          <span className="xs-tip__row">
            <button type="button" className="xs-btn xs-btn--primary" onClick={() => doneTour()}>{tx('知道了', 'Got it')}</button>
          </span>
        </div>
      )}
      <div className={step === 3 ? 'xv-deck xs-lit xs-lit--still' : lit(2, 'xv-deck')}>
        <svg className="xv-hull" viewBox="0 0 320 170" preserveAspectRatio="none" aria-hidden>
          <path className="xv-hull__sail" d="M150,2 Q250,40 158,84 L96,84 Q140,46 150,2 Z" />
          <path className="xv-hull__mast" d="M150,0 h5 v100 h-5 Z" />
          <path className="xv-hull__body" d="M6,64 L46,64 L52,84 L268,84 L278,58 L314,52 Q312,132 258,164 L70,164 Q16,146 6,64 Z" />
        </svg>
        <div className={`xv-slots xv-slots--${open.length}`}>
          {open.map((p) => {
            const c = game.posts[p.id];
            const bonus = c ? expBonus(game, c, p.id) : 0;
            const risks = list.filter((f) => !f.hidden && f.kind === p.id);
            return (
              <div key={p.id} className="xv-berth">
                <button type="button" className={`xv-slot${c ? ' xv-slot--on' : sel ? ' xv-slot--ready' : ''}${step === 2 && teach?.post === p.id ? ' xs-point' : ''}`} onClick={() => tapPost(p.id)} aria-label={tx(`${p.name}，防${KIND_NAME[p.id]}，靠${STAT_NAME[p.stat]}，${hard[p.id] ? `这趟${HARD[hard[p.id]!].name}，` : ''}${c ? CREW[c].name : '空着'}`, `${p.name}, against ${KIND_NAME[p.id]}, uses ${STAT_NAME[p.stat]}, ${hard[p.id] ? `${HARD[hard[p.id]!].name} this trip, ` : ''}${c ? CREW[c].name : 'empty'}`)}>
                  <span className="xv-slot__name">
                    {p.name}
                  </span>
                  <span className="xv-slot__guard">{tx(<>
                    靠<b>{STAT_NAME[p.stat]}</b>防{KIND_NAME[p.id]}
                    {hard[p.id] && <HardTag level={hard[p.id]!} />}
                  </>, <><b>{STAT_NAME[p.stat]}</b> vs {KIND_NAME[p.id]}
                    {hard[p.id] && <HardTag level={hard[p.id]!} />}</>)}</span>
                  <span className="xv-slot__who">
                    {c ? (
                      <>
                        <Face id={c} size={22} /> {CREW[c].name}
                        {bonus > 0 && <b className="xs-ok">+{bonus}</b>}
                      </>
                    ) : (
                      <span className="xs-muted">{tx('空着', 'Empty')}</span>
                    )}
                  </span>
                </button>
                <div className="xv-berth__risks">
                  {risks.length ? (
                    risks.map((f, i) => <PostRisk key={i} game={game} f={f} />)
                  ) : (
                    <span className="xv-risk xs-muted">{unseen.includes(p.id) ? tx(`${KIND_NAME[p.id]} ? 可能有`, `${KIND_NAME[p.id]}? maybe`) : tx(`没有${KIND_NAME[p.id]}`, `No ${KIND_NAME[p.id]}`)}</span>
                  )}
                </div>
                <button type="button" className="xv-berth__more" aria-expanded={about === p.id} aria-controls="xv-post-about" aria-label={tx(`${p.name}的介绍`, `About ${p.name}`)} onClick={() => setAbout(about === p.id ? null : p.id)}>
                  {about === p.id ? tx('收起 ▴', 'Close ▴') : tx('介绍 ▾', 'About ▾')}
                </button>
              </div>
            );
          })}
        </div>
      </div>
      {about && <PostAbout game={game} post={about} />}
      {step === 1 || step === 2 ? (
        <div ref={tip} className="xs-tip" role="status">
          <span>
            {step === 1 ? (
              <>
                <b>{tx(<>① 先点{teach ? CREW[teach.who].name : '一个人'}</>, <>① Tap {teach ? CREW[teach.who].name : 'a person'}</>)}</b> ▾{' '}
                {teach ? tx(`这趟有${KIND_NAME[teach.kind]}，看${STAT_NAME[KIND_STAT[teach.kind]]}，${CREW[teach.who].name}最高。`, `There is ${KIND_NAME[teach.kind]} this trip. It needs ${STAT_NAME[KIND_STAT[teach.kind]]}, and ${CREW[teach.who].name} has the most.`) : tx(`${open.map((p) => `${KIND_NAME[p.id]}看${STAT_NAME[p.stat]}`).join('，')}。`, `${open.map((p) => `${KIND_NAME[p.id]} needs ${STAT_NAME[p.stat]}`).join(', ')}.`)}
              </>
            ) : (
              <>
                <b>{tx(<>② 再点{teach ? postName(teach.post) : '一个岗位'}</>, <>② Tap {teach ? postName(teach.post) : 'a post'}</>)}</b> ▴ {teach ? tx(`遇到${KIND_NAME[teach.kind]}，${CREW[sel!].name}的${STAT_NAME[KIND_STAT[teach.kind]]}×${POST_TIMES}。`, `Against ${KIND_NAME[teach.kind]}, ${CREW[sel!].name}’s ${STAT_NAME[KIND_STAT[teach.kind]]} counts ×${POST_TIMES}.`) : tx(`遇到这个岗位防的风险，${CREW[sel!].name}的能力×${POST_TIMES}。`, `Against that post’s risk, ${CREW[sel!].name} counts ×${POST_TIMES}.`)}
              </>
            )}
            {hint && <span className="xs-bad"> {hint}</span>}
          </span>
          <span className="xs-tip__row">
            <button type="button" className="xs-btn xs-btn--small" onClick={() => doneTour()}>{tx('跳过', 'Skip')}</button>
            <button type="button" className="xs-btn xs-btn--small" onClick={() => doneTour(true)}>{tx('不再显示任何教程', 'Never show tips again')}</button>
          </span>
        </div>
      ) : (
        <p className="xv-hint xs-small" role="status">
          {hint || (sel ? tx(`把${CREW[sel].name}放到哪个岗位？`, `Which post for ${CREW[sel].name}?`) : tx(`全船能力相加。遇到岗位防的风险，在岗的人能力×${POST_TIMES}。`, `The whole crew’s abilities add up. Against a post’s risk, the person there counts ×${POST_TIMES}.`))}
        </p>
      )}
      <div className={lit(1, 'xv-crew')}>
        {game.team.map((c, i) => {
          const post = postOf(game.posts, c);
          const weak = game.weak.includes(c);
          const rest = !canPost(game, c);
          const second = !rest && !!game.streak?.[c];
          return (
            <Fragment key={c}>
              <div className="xv-berth">
                <button type="button" className={`xv-hand${sel === c ? ' xv-hand--sel' : post ? ' xv-hand--on' : rest ? ' xv-hand--rest' : ''}${step === 1 && teach?.who === c ? ' xs-point' : ''}`} aria-pressed={sel === c} onClick={() => tapHand(c)}>
                  <span className="xv-hand__head">
                    <Face id={c} size={26} badge={weak ? tx('伤', 'Hurt') : undefined} />
                    <span>
                      <b>{CREW[c].name}</b>
                      <span className={post ? 'xs-ok' : 'xs-muted'}>{post ? POSTS.find((x) => x.id === post)!.name : weak ? tx('养伤病', 'Recovering') : rest ? tx('这趟歇', 'Resting') : tx('水手', 'Sailor')}</span>
                    </span>
                  </span>
                  <StatLine stats={game.stats[c]} weak={weak} use={useful} base={CREW[c].stats} />
                  {POSTS.filter((x) => expBonus(game, c, x.id)).map((x) => (
                    <span key={x.id} className="xv-hand__skill">
                      {x.name} <b>+{expBonus(game, c, x.id)}</b>
                    </span>
                  ))}
                  {second && <span className="xv-hand__streak">{tx('上趟在岗', 'On duty last trip')}</span>}
                </button>
                <button type="button" className="xv-berth__more" aria-expanded={person === c} aria-controls="xv-crew-about" aria-label={tx(`${CREW[c].name}的详情`, `About ${CREW[c].name}`)} onClick={() => setPerson(person === c ? null : c)}>
                  {person === c ? tx('收起 ▴', 'Close ▴') : tx('详情 ▾', 'More ▾')}
                </button>
              </div>
              {i === panelAfter && person && <CrewAbout game={game} id={person} />}
            </Fragment>
          );
        })}
      </div>
      {game.trip > 1 && <p className="xs-small xs-muted">{tx('在同一个岗位干满 2 趟，以后在这个岗位合计 +1，满 5 趟 +2。绿色数字是涨过的能力。', 'After 2 trips at the same post a person adds +1 to its total, after 5 trips +2. Green numbers are abilities that have grown.')}</p>}
      {game.trip > REST_FROM && <p className="xs-small xs-muted">{tx('连着上岗两趟的人，下一趟要歇，只当水手。标「上趟在岗」的人，这趟再上岗，下趟就得歇。', 'After two trips on duty in a row a person rests the next one as a sailor. Anyone marked “On duty last trip” who serves again now must rest next trip.')}</p>}
      {game.weak.length > 0 && <p className="xs-small xs-muted">{tx('标「伤」的人还没养好，这趟不能上岗，只当水手，能力各 −1（红字已经减过）。', 'Anyone marked “Hurt” hasn’t recovered: no post this trip, sailor only, all abilities −1 (red numbers already include it).')}</p>}
      <button type="button" className="xs-btn xs-btn--small" onClick={() => guide.show('v-posts')}>{tx('怎么派岗？', 'How do posts work?')}</button>
      <div className="xs-sticky">
        <button type="button" className="xs-btn xs-btn--primary" onClick={onSail}>{tx(<>
          出航（上岗 {n}/{max}）
        </>, <>Set sail (on duty {n}/{max})</>)}</button>
      </div>
    </div>
  );
}
