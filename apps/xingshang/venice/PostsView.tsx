import { Fragment, useEffect, useRef, useState } from 'react';
import type { AppStorage } from '../../../shared/storage';
import { CREW, DEEP_LOAD, DEEP_STEP, KIND_NAME, KIND_STAT, PORTS, POSTS, REST_FROM, STAT_NAME, STAT_POST, type CrewId, type Post } from './data';
import { assign, draftTest, expBonus, harderKinds, hiddenKinds, mainRisks, maxPosted, mustRest, outlook, plan, postOf, postsOpen, total, voyageCards, type Draft, type Forecast, type Game } from './engine';
import { GoodStory } from '../GoodStory';
import { useGuides, type Guide } from '../guides';
import { POST_HEADS, POST_STORIES } from './stories';
import { CrewAbout } from './CrewAbout';
import { Face, StatLine } from './parts';

const MARK = { safe: '✓', maybe: '?', lost: '✕' } as const;
const LOOK = { safe: '稳过', maybe: '看运气', lost: '过不了' } as const;

/** Something aboard that settles this kind of trouble whatever the total. */
const freePass = (game: Game, f: Forecast) => (f.kind === 'doc' && game.medicine ? '有老师给的药' : f.kind === 'scr' && game.letter ? '有港务官的信' : undefined);

function ForecastChip({ game, f }: { game: Game; f: Forecast }) {
  if (f.hidden) {
    const likely = mainRisks(game.trip, game.at, game.to!);
    return (
      <div className="xv-fore xv-fore--hidden">
        <span className="xv-fore__kind">？ 没探到</span>
        <span className="xv-fore__need">多半是{likely.map((k) => KIND_NAME[k]).join('、')}</span>
      </div>
    );
  }
  const look = outlook(game, f);
  return (
    <div className={`xv-fore xv-fore--${look}`}>
      <span className="xv-fore__kind">
        {KIND_NAME[f.kind]} · {LOOK[look]}
        {harderKinds(game, game.to!).includes(f.kind) && <span className="xv-hard">困难</span>}
      </span>
      <span className="xv-fore__need">
        {freePass(game, f) ?? `看全船${STAT_NAME[KIND_STAT[f.kind]]}，没有岗位能加倍`}
      </span>
    </div>
  );
}

/** A forecast as one line right under the post that guards against it. */
function PostRisk({ game, f }: { game: Game; f: Forecast }) {
  const look = outlook(game, f);
  return (
    <span className={`xv-risk xv-risk--${look}`}>
      <span aria-hidden>{MARK[look]}</span> {LOOK[look]}
    </span>
  );
}

/** The shallow-harbour test a heavy ship faces at the end of the trip. */
function DraftChip({ d, load }: { d: Draft; load: number }) {
  // Below DEEP_LOAD there is no test at all.
  const less = Math.min(Math.ceil((d.range[1] - d.total) / DEEP_STEP), load - DEEP_LOAD + 1);
  return (
    <div className={`xv-fore xv-fore--wide xv-fore--${d.look}`}>
      <span className="xv-fore__kind">进港吃水 · {LOOK[d.look]}</span>
      <span className="xv-fore__need">
        {d.shoal.stats.map((s) => `${POSTS.find((p) => p.id === STAT_POST[s])!.name}${STAT_NAME[s]}×2`).join('，')}。{d.look !== 'safe' && `少装 ${less} 份就稳过。`}
      </span>
    </div>
  );
}

/** Tutorials for posting: the basics, what changes on trip 4, and the shallow-harbour test. */
const postsGuides = (game: Game, base: number, draft: boolean): Guide[] => [
  {
    id: 'v-posts',
    title: '怎么派岗',
    inPlace: true,
    body: (
      <>
        <li>
          <b>先看预报</b>：每个岗位下面写着它要防的事，几件就几行：绿色 ✓ 稳过，黄色 ? 看运气，红色 ✕ 过不了。换人时马上会变。标「困难」的风险，这趟比平时难挡。
        </li>
        <li>
          <b>全船能力相加</b>：不管上不上岗，每个人的能力都加进合计。上岗的人遇到自己岗位防的风险，能力×2，比如水手长遇到风暴，体力×2。点岗位下面的「介绍」看说明。
        </li>
        <li>
          <b>怎么派</b>：先点下面的一个人，再点船上的岗位。点已经有人的岗位，就把人撤下来。
        </li>
        <li>
          <b>试一试</b>：卢卡体力 {game.stats.luka.body}，让他当水手长，体力合计就从 {base} 变成 {total(game, 'bos', { bos: 'luka' })}。
        </li>
      </>
    ),
  },
  {
    id: 'v-posts-more',
    title: '派岗：从现在起要取舍',
    when: game.trip >= 4,
    body: (
      <>
        <li>
          <b>五个岗位，最多派三个人</b>：看预报，决定这趟不防什么。
        </li>
        <li>
          <b>有一张没探到</b>：预报里标「？」的那张，出海才知道是什么。岗位下写「? 可能有」的，就可能是它；写「无」的，这趟肯定没有。
        </li>
        <li>
          <b>要轮着来</b>：同一个人连着上岗两趟，下一趟必须歇，只当水手。标「上趟在岗」的人，这趟再上岗，下趟就得歇。
        </li>
      </>
    ),
  },
  {
    id: 'v-draft',
    title: '船太沉，进港要小心',
    when: draft,
    body: (
      <>
        <li>
          <b>多一关</b>：货装到 {DEEP_LOAD} 份以上，进浅水港要过吃水这一关，预报里单独有一格。
        </li>
        <li>
          <b>看两项能力</b>：两项全船合计加在一起。对应的两个岗位派上人，各自能力×2。
        </li>
        <li>
          <b>不够怎么办</b>：换人上岗，或者回去少装几份，也可以去水深的港口。
        </li>
      </>
    ),
  },
];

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
        <b>
          {p.name}：对抗{kind}时，{stat}×2
        </b>
        <span>遇到{kind}，全船{stat}相加，在这个岗位上的人{stat}×2。遇到别的风险不翻倍。</span>
        <span>
          全船{stat} {total(game, post, {})}，
          {c ? (
            <>
              {CREW[c].name}在岗{bonus > 0 && `（熟练 +${bonus}）`}，{kind}合计 <b>{total(game, post)}</b>
            </>
          ) : (
            '现在空着，没人×2'
          )}
          。
        </span>
      </div>
      <GoodStory story={POST_STORIES[post]} heads={POST_HEADS} />
    </div>
  );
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
  const hard = harderKinds(game, game.to!);
  const unseen = hiddenKinds(game, game.to!);
  const loose = list.filter((f) => f.hidden || !open.some((p) => p.id === f.kind));
  const draft = draftTest(game, game.to!, plan(game).used);
  const guide = useGuides(storage, postsGuides(game, total(game, 'bos', {}), !!draft));

  // The first time, light up one part of the screen after another: a person, a post, the forecast.
  const [placed, setPlaced] = useState<Post | null>(null);
  const step = guide.tour !== 'v-posts' ? 0 : placed ? 3 : sel ? 2 : 1;
  const tip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (step) tip.current?.scrollIntoView({ block: step === 2 ? 'end' : 'center' });
  }, [step]);
  const lit = (at: number, cls: string) => (step === at ? `${cls} xv-lit` : cls);
  const doneTour = (off = false) => {
    guide.finish('v-posts', off);
    setPlaced(null);
  };

  const tapHand = (c: CrewId) => {
    if (mustRest(game, c)) {
      setSel(null);
      return setHint(`${CREW[c].name}连着上岗两趟，这趟歇着，只当水手。`);
    }
    setSel(sel === c ? null : c);
    setHint('');
  };
  const tapPost = (p: Post) => {
    const holder = game.posts[p];
    if (sel && holder !== sel) {
      const posts = assign(game, p, sel);
      if (!posts) return setHint(`最多派 ${max} 个人上岗，先撤下一个。`);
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
      return setHint(`${CREW[holder].name}回去当水手了。`);
    }
    setHint('先点下面的一个人，再点岗位。');
  };

  return (
    <div className="xs-page xv-posts">
      {guide.node}
      {step > 0 && <div className="xv-scrim" aria-hidden />}
      <div className="xv-head">
        <button type="button" className="xs-btn xs-btn--small" onClick={onBack}>
          ← 换目的地
        </button>
        <b>
          {PORTS[game.at].name} → {PORTS[game.to!].name}
        </b>
      </div>
      {(loose.length > 0 || draft) && (
        <div className="xv-fores" aria-label="没有岗位能防，或没探到的事">
          {loose.map((f, i) => (
            <ForecastChip key={i} game={game} f={f} />
          ))}
          {draft && <DraftChip d={draft} load={plan(game).used} />}
        </div>
      )}
      {placed && step === 3 && (
        <div ref={tip} className="xv-tip" role="status">
          <span>
            <b>{CREW[game.posts[placed]!].name}</b>当{POSTS.find((p) => p.id === placed)!.name}，遇到{KIND_NAME[placed]}，{STAT_NAME[KIND_STAT[placed]]}×2。下面写着这趟的结果：✓ 稳过，? 看运气，✕ 过不了。
            {n < max && `还能再派 ${max - n} 个人。`}
          </span>
          <span className="xv-tip__row">
            <button type="button" className="xs-btn xs-btn--primary" onClick={() => doneTour()}>
              知道了
            </button>
          </span>
        </div>
      )}
      <div className={step === 3 ? 'xv-deck xv-lit xv-lit--still' : lit(2, 'xv-deck')}>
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
                <button type="button" className={c ? 'xv-slot xv-slot--on' : sel ? 'xv-slot xv-slot--ready' : 'xv-slot'} onClick={() => tapPost(p.id)} aria-label={`${p.name}，防${KIND_NAME[p.id]}，靠${STAT_NAME[p.stat]}，${hard.includes(p.id) ? '这趟困难，' : ''}${c ? CREW[c].name : '空着'}`}>
                  <span className="xv-slot__name">
                    {p.name}
                  </span>
                  <span className="xv-slot__guard">
                    靠<b>{STAT_NAME[p.stat]}</b>防{KIND_NAME[p.id]}
                    {hard.includes(p.id) && <span className="xv-hard">困难</span>}
                  </span>
                  <span className="xv-slot__who">
                    {c ? (
                      <>
                        <Face id={c} size={22} /> {CREW[c].name}
                        {bonus > 0 && <b className="xs-ok">+{bonus}</b>}
                      </>
                    ) : (
                      <span className="xs-muted">空着</span>
                    )}
                  </span>
                </button>
                <div className="xv-berth__risks">
                  {risks.length ? (
                    risks.map((f, i) => <PostRisk key={i} game={game} f={f} />)
                  ) : (
                    <span className="xv-risk xs-muted">{unseen.includes(p.id) ? '? 可能有' : '无'}</span>
                  )}
                </div>
                <button type="button" className="xv-berth__more" aria-expanded={about === p.id} aria-controls="xv-post-about" aria-label={`${p.name}的介绍`} onClick={() => setAbout(about === p.id ? null : p.id)}>
                  {about === p.id ? '收起 ▴' : '介绍 ▾'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
      {about && <PostAbout game={game} post={about} />}
      {step === 1 || step === 2 ? (
        <div ref={tip} className="xv-tip" role="status">
          <span>
            {step === 1 ? (
              <>
                <b>① 先点一个人</b> ▾ {open.map((p) => `${KIND_NAME[p.id]}看${STAT_NAME[p.stat]}`).join('，')}。
              </>
            ) : (
              <>
                <b>② 再点一个岗位</b> ▴ 遇到这个岗位防的风险，{CREW[sel!].name}的能力×2。
              </>
            )}
            {hint && <span className="xs-bad"> {hint}</span>}
          </span>
          <span className="xv-tip__row">
            <button type="button" className="xs-btn xs-btn--small" onClick={() => doneTour()}>
              跳过
            </button>
            <button type="button" className="xs-btn xs-btn--small" onClick={() => doneTour(true)}>
              不再显示任何教程
            </button>
          </span>
        </div>
      ) : (
        <p className="xv-hint xs-small" role="status">
          {hint || (sel ? `把${CREW[sel].name}放到哪个岗位？` : '全船能力相加。遇到岗位防的风险，在岗的人能力×2。')}
        </p>
      )}
      <div className={lit(1, 'xv-crew')}>
        {game.team.map((c, i) => {
          const post = postOf(game.posts, c);
          const weak = game.weak.includes(c);
          const rest = mustRest(game, c);
          const second = !rest && !!game.streak?.[c];
          return (
            <Fragment key={c}>
              <div className="xv-berth">
                <button type="button" className={sel === c ? 'xv-hand xv-hand--sel' : post ? 'xv-hand xv-hand--on' : rest ? 'xv-hand xv-hand--rest' : 'xv-hand'} aria-pressed={sel === c} onClick={() => tapHand(c)}>
                  <span className="xv-hand__head">
                    <Face id={c} size={26} badge={weak ? '半' : undefined} />
                    <span>
                      <b>{CREW[c].name}</b>
                      <span className={post ? 'xs-ok' : 'xs-muted'}>{post ? POSTS.find((x) => x.id === post)!.name : rest ? '这趟歇' : '水手'}</span>
                    </span>
                  </span>
                  <StatLine stats={game.stats[c]} weak={weak} base={CREW[c].stats} />
                  {POSTS.filter((x) => expBonus(game, c, x.id)).map((x) => (
                    <span key={x.id} className="xv-hand__skill">
                      {x.name} <b>+{expBonus(game, c, x.id)}</b>
                    </span>
                  ))}
                  {second && <span className="xv-hand__streak">上趟在岗</span>}
                </button>
                <button type="button" className="xv-berth__more" aria-expanded={person === c} aria-controls="xv-crew-about" aria-label={`${CREW[c].name}的详情`} onClick={() => setPerson(person === c ? null : c)}>
                  {person === c ? '收起 ▴' : '详情 ▾'}
                </button>
              </div>
              {i === panelAfter && person && <CrewAbout game={game} id={person} />}
            </Fragment>
          );
        })}
      </div>
      {game.trip > 1 && <p className="xs-small xs-muted">在同一个岗位干满 2 趟，以后在这个岗位合计 +1，满 5 趟 +2。绿色数字是涨过的能力。</p>}
      {game.trip > REST_FROM && <p className="xs-small xs-muted">连着上岗两趟的人，下一趟要歇，只当水手。标「上趟在岗」的人，这趟再上岗，下趟就得歇。</p>}
      {game.weak.length > 0 && <p className="xs-small xs-muted">标「半」的人还没恢复，这趟能力减半。</p>}
      <button type="button" className="xs-btn xs-btn--small" onClick={() => guide.show('v-posts')}>
        怎么派岗？
      </button>
      <div className="xs-sticky">
        <button type="button" className="xs-btn xs-btn--primary" onClick={onSail}>
          出航（上岗 {n}/{max}）
        </button>
      </div>
    </div>
  );
}
