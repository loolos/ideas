import { useState } from 'react';
import { CREW, KIND_NAME, KIND_STAT, PORTS, POSTS, REST_FROM, STAT_NAME, type CrewId, type Post } from './data';
import { assign, expBonus, mainRisks, maxPosted, mustRest, outlook, postOf, postsOpen, range, total, type Forecast, type Game } from './engine';
import { Face, StatLine } from './parts';

const LOOK = { safe: '稳过', maybe: '看运气', lost: '挡不住' } as const;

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
  const [lo, hi] = range(game, f);
  const free = (f.kind === 'doc' && game.medicine) || (f.kind === 'scr' && game.letter);
  return (
    <div className={`xv-fore xv-fore--${look}`}>
      <span className="xv-fore__kind">
        {KIND_NAME[f.kind]} · {LOOK[look]}
      </span>
      <span className="xv-fore__need">
        {free ? (f.kind === 'doc' ? '有老师给的药' : '有港务官的信') : <>{STAT_NAME[KIND_STAT[f.kind]]} <b>{total(game, f.kind)}</b> / {lo}–{hi}</>}
      </span>
    </div>
  );
}

export function PostsView({ game, onChange, onBack, onSail }: { game: Game; onChange: (g: Game) => void; onBack: () => void; onSail: () => void }) {
  const [sel, setSel] = useState<CrewId | null>(null);
  const [hint, setHint] = useState('');
  const open = postsOpen(game.trip);
  const max = maxPosted(game.trip);
  const n = Object.keys(game.posts).length;
  const list = game.forecast[game.to!] ?? [];
  const idle = game.team.filter((c) => !postOf(game.posts, c));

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
      <div className="xv-head">
        <button type="button" className="xs-btn xs-btn--small" onClick={onBack}>
          ← 换目的地
        </button>
        <b>
          {PORTS[game.at].name} → {PORTS[game.to!].name}
        </b>
      </div>
      <div className="xv-fores" aria-label="海况预报">
        {list.map((f, i) => (
          <ForecastChip key={i} game={game} f={f} />
        ))}
      </div>
      <div className="xv-deck">
        <svg className="xv-hull" viewBox="0 0 320 170" preserveAspectRatio="none" aria-hidden>
          <path className="xv-hull__sail" d="M150,2 Q250,40 158,84 L96,84 Q140,46 150,2 Z" />
          <path className="xv-hull__mast" d="M150,0 h5 v100 h-5 Z" />
          <path className="xv-hull__body" d="M6,64 L46,64 L52,84 L268,84 L278,58 L314,52 Q312,132 258,164 L70,164 Q16,146 6,64 Z" />
        </svg>
        <div className={`xv-slots xv-slots--${open.length}`}>
          {open.map((p) => {
            const c = game.posts[p.id];
            const bonus = c ? expBonus(game, c, p.id) : 0;
            return (
              <button key={p.id} type="button" className={c ? 'xv-slot xv-slot--on' : sel ? 'xv-slot xv-slot--ready' : 'xv-slot'} onClick={() => tapPost(p.id)} aria-label={`${p.name}，${c ? CREW[c].name : '空着'}`}>
                <span className="xv-slot__name">{p.name}</span>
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
                <span className="xv-slot__sum">
                  {KIND_NAME[p.id]} · {STAT_NAME[p.stat]} <b>{total(game, p.id)}</b>
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <p className="xv-hint xs-small" role="status">
        {hint || (sel ? `把${CREW[sel].name}放到哪个岗位？` : `上岗的人算两份，其余 ${idle.length} 人当水手算一份。`)}
      </p>
      <div className="xv-crew">
        {game.team.map((c) => {
          const post = postOf(game.posts, c);
          const weak = game.weak.includes(c);
          const rest = mustRest(game, c);
          const second = !rest && !!game.streak?.[c];
          return (
            <button key={c} type="button" className={sel === c ? 'xv-hand xv-hand--sel' : post ? 'xv-hand xv-hand--on' : rest ? 'xv-hand xv-hand--rest' : 'xv-hand'} aria-pressed={sel === c} onClick={() => tapHand(c)}>
              <span className="xv-hand__head">
                <Face id={c} size={26} badge={weak ? '半' : undefined} />
                <span>
                  <b>{CREW[c].name}</b>
                  <span className={post ? 'xs-ok' : 'xs-muted'}>{post ? POSTS.find((x) => x.id === post)!.name : rest ? '这趟歇' : '水手'}</span>
                </span>
              </span>
              <StatLine stats={game.stats[c]} weak={weak} />
              {second && <span className="xv-hand__streak">上趟在岗</span>}
            </button>
          );
        })}
      </div>
      {game.trip > REST_FROM && <p className="xs-small xs-muted">连着上岗两趟的人，下一趟要歇，只当水手。标「上趟在岗」的人，这趟再上岗，下趟就得歇。</p>}
      {game.weak.length > 0 && <p className="xs-small xs-muted">标「半」的人还没恢复，这趟各项只算一半。</p>}
      <div className="xs-sticky">
        <button type="button" className="xs-btn xs-btn--primary" onClick={onSail}>
          出航（上岗 {n}/{max}）
        </button>
      </div>
    </div>
  );
}
