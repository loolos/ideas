import { useMemo, useState, type ComponentType, type ReactNode } from 'react';
import { tx } from '../../shared/i18n';
import { usePersistentState } from '../../shared/storage';
import { allItems, decks, itemsIn, type Item } from './decks';
import type { GameId, GameProps, Result } from './engine';
import { Choice } from './games/Choice';
import { Match } from './games/Match';
import { Rain } from './games/Rain';
import { Tiles } from './games/Tiles';
import { confetti, FxLayer } from './fx';
import { storage, weakest, type DirSetting } from './mastery';
import { Bar, Face, Pair } from './parts';
import { sounds } from './sounds';
import { Table } from './Table';
import '../../shared/ui/ui.css';
import './card-drill.css';

interface Game {
  id: GameId;
  name: string;
  about: string;
  /** Shown once, before the first round. */
  hint: string;
  Play: ComponentType<GameProps>;
}

const games: Game[] = [
  {
    id: 'choice', name: tx('单选题', 'Quiz'), about: tx('15 题', '15 questions'), Play: Choice,
    hint: tx('看上面的字，在下面选出对应的。答错的过几题会再出现。', 'Pick the match for the big sign. What you miss comes back soon.'),
  },
  {
    id: 'match', name: tx('对对碰', 'Match'), about: tx('60 秒', '60 seconds'), Play: Match,
    hint: tx('左右各点一个，配成一对就消失。60 秒内配得越多越好。', 'Tap one on each side to make a pair. Clear as many as you can in 60 seconds.'),
  },
  {
    id: 'tiles', name: tx('翻牌', 'Tiles'), about: tx('清空 8 对', 'Clear 8 pairs'), Play: Tiles,
    hint: tx('点中对应的两张牌，它们就会消失。60 秒内清空。', 'Tap two tiles that belong together and they vanish. Clear all in 60 seconds.'),
  },
  {
    id: 'rain', name: tx('单词雨', 'Rain'), about: tx('60 秒，3 条命', '60 s, 3 lives'), Play: Rain,
    hint: tx('在卡片落地前点出答案。连击越高，落得越快。', 'Tap the answer before a card lands. The longer your combo, the faster they fall.'),
  },
];

type View =
  | { at: 'home' }
  | { at: 'table' }
  | { at: 'play'; game: Game; only?: Item[] }
  | { at: 'result'; game: Game; result: Result; record: boolean };

const firstGroup = (deckId: string) => `${deckId}/${decks.find((d) => d.id === deckId)!.groups[0].id}`;

/** The number worth beating in each game. Tiles: fewer seconds is better. */
const scoreOf = (game: GameId, r: Result) =>
  ({ choice: r.right, match: r.right, rain: r.right, tiles: Math.max(1, Math.round(r.seconds)) })[game];
const bestText = (game: GameId, n: number) =>
  ({
    choice: tx(`最好 ${n} 对`, `Best: ${n} right`),
    match: tx(`最好 ${n} 对`, `Best: ${n} pairs`),
    tiles: tx(`最快 ${n} 秒`, `Best: ${n} s`),
    rain: tx(`最好 ${n} 张`, `Best: ${n} cards`),
  })[game];

export function App() {
  return (
    <>
      <Screens />
      <FxLayer />
    </>
  );
}

function Screens() {
  const [savedGroups, setGroups] = usePersistentState<string[]>(storage, 'groups', [firstGroup('hiragana')]);
  const [dir, setDir] = usePersistentState<DirSetting>(storage, 'dir', 'f');
  const [seen, setSeen] = usePersistentState<GameId[]>(storage, 'hints', []);
  const [bests, setBests] = usePersistentState<Partial<Record<GameId, number>>>(storage, 'bests', {});
  const [view, setView] = useState<View>({ at: 'home' });
  // A deck may drop or rename a group later; never end up with nothing to ask.
  const groups = useMemo(() => {
    const valid = savedGroups.filter((g) => allItems.some((i) => i.group === g));
    return valid.length ? valid : [firstGroup('hiragana')];
  }, [savedGroups]);
  const pool = useMemo(() => itemsIn(groups), [groups]);
  const home = () => setView({ at: 'home' });
  const play = (game: Game, only?: Item[]) => setView({ at: 'play', game, only });

  if (view.at === 'table') return <Table first={pool[0].deck} onBack={home} />;

  if (view.at === 'play') {
    const { game, only } = view;
    const done = (result: Result) => {
      const score = scoreOf(game.id, result);
      const old = bests[game.id];
      // Extra practice and the other tile mode are different games; no records there.
      const counts = !only && !(game.id === 'tiles' && (!result.cleared || storage.get('faceDown', false)));
      const record = counts && score > 0 && (old === undefined || (game.id === 'tiles' ? score < old : score > old));
      if (record) setBests({ ...bests, [game.id]: score });
      const beaten = record && old !== undefined;
      const good = beaten || (score > 0 && result.right >= result.wrong * 4);
      sounds.end(good);
      if (good) confetti();
      setView({ at: 'result', game, result, record: beaten });
    };
    return (
      <div className="cd-app">
        <Bar title={only ? tx('练错的', 'Practise misses') : game.name} onBack={home} />
        {seen.includes(game.id) ? (
          <game.Play pool={only ?? pool} around={pool} dir={dir} onDone={done} />
        ) : (
          <main className="cd-hint">
            <p>{game.hint}</p>
            <button type="button" className="ui-btn ui-btn--primary cd-big" onClick={() => setSeen([...seen, game.id])}>
              {tx('开始', 'Start')}
            </button>
          </main>
        )}
      </div>
    );
  }

  if (view.at === 'result') {
    const { game, result, record } = view;
    const total = result.right + result.wrong;
    return (
      <div className="cd-app">
        <Bar title={game.name} onBack={home} />
        <main className="cd-scroll">
          {record && <p className="cd-record">{tx('新纪录', 'New record')}</p>}
          <dl className="cd-numbers">
            <div><dt>{tx('答对', 'Right')}</dt><dd>{result.right}</dd></div>
            <div><dt>{tx('正确率', 'Accuracy')}</dt><dd>{total ? Math.round((result.right / total) * 100) : 0}%</dd></div>
            <div>
              {game.id === 'tiles'
                ? <><dt>{tx('用时', 'Time')}</dt><dd>{Math.round(result.seconds)}{tx(' 秒', ' s')}</dd></>
                : <><dt>{tx('最高连击', 'Best combo')}</dt><dd>{result.best}</dd></>}
            </div>
          </dl>
          {result.missed.length > 0 && (
            <>
              <h2 className="cd-label">{tx('这局错的', 'You missed')}</h2>
              <div className="cd-missed">
                {result.missed.map((i) => <Pair key={i.id} item={i} />)}
              </div>
              <button type="button" className="ui-btn ui-btn--primary cd-big" onClick={() => play(games[0], result.missed)}>
                {tx('只练错的', 'Practise only these')}
              </button>
            </>
          )}
          <button
            type="button"
            className={`ui-btn cd-big${result.missed.length ? '' : ' ui-btn--primary'}`}
            onClick={() => play(game)}
          >
            {tx('再来一局', 'Play again')}
          </button>
        </main>
      </div>
    );
  }

  const active = decks.filter((d) => groups.some((g) => g.startsWith(`${d.id}/`)));
  const toggleDeck = (id: string) => {
    const rest = groups.filter((g) => !g.startsWith(`${id}/`));
    if (rest.length === groups.length) setGroups([...groups, firstGroup(id)]);
    else if (rest.length) setGroups(rest);
  };
  const toggleGroup = (id: string) => {
    const rest = groups.filter((g) => g !== id);
    if (rest.length === groups.length) setGroups([...groups, id]);
    else if (rest.length) setGroups(rest);
  };
  const weak = weakest(pool, dir, 6);
  const sample = pool[0];
  const f = <Face item={sample} side="f" />;
  const b = <Face item={sample} side="b" />;
  const directions: [DirSetting, ReactNode][] = [
    ['f', <>{f} → {b}</>],
    ['b', <>{b} → {f}</>],
    ['mixed', tx('混合', 'Mixed')],
  ];
  return (
    <div className="cd-app">
      <Bar title={tx('字卡雨', 'Card Drill')} />
      <main className="cd-scroll">
        <h2 className="cd-label">{tx('词库（可多选）', 'Decks (pick any)')}</h2>
        <div className="cd-chips">
          {decks.map((d) => (
            <button type="button" key={d.id} aria-pressed={active.includes(d)} onClick={() => toggleDeck(d.id)}>
              {d.name}
            </button>
          ))}
        </div>
        <details className="cd-range">
          <summary>{tx(`范围：${pool.length} 张`, `Range: ${pool.length} cards`)}</summary>
          {active.map((d) => (
            <div key={d.id} className="cd-range__deck">
              <span>{d.name}</span>
              <div className="cd-chips">
                {d.groups.map((g) => (
                  <button
                    type="button"
                    key={g.id}
                    aria-pressed={groups.includes(`${d.id}/${g.id}`)}
                    onClick={() => toggleGroup(`${d.id}/${g.id}`)}
                  >
                    {g.name}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </details>
        <h2 className="cd-label">{tx('看什么，选什么', 'Question → answer')}</h2>
        <div className="cd-segment">
          {directions.map(([id, label]) => (
            <button type="button" key={id} aria-pressed={dir === id} onClick={() => setDir(id)}>{label}</button>
          ))}
        </div>
        <div className="cd-games">
          {games.map((g) => (
            <button type="button" key={g.id} className={`cd-gamebtn cd-gamebtn--${g.id}`} onClick={() => play(g)}>
              <strong>{g.name}</strong>
              <span>{bests[g.id] === undefined ? g.about : bestText(g.id, bests[g.id]!)}</span>
            </button>
          ))}
        </div>
        <button type="button" className="cd-weak" onClick={() => setView({ at: 'table' })}>
          <span className="cd-weak__label">{weak.length ? tx('最该练的', 'Needs practice') : tx('熟练度', 'Progress')}</span>
          <span className="cd-weak__list">{weak.map((i) => <Face key={i.id} item={i} side="f" />)}</span>
          <span aria-hidden="true">›</span>
        </button>
      </main>
    </div>
  );
}
