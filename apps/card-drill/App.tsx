import { useMemo, useState, type ComponentType, type ReactNode } from 'react';
import { tx } from '../../shared/i18n';
import { usePersistentState } from '../../shared/storage';
import { Boards, Ranking } from './Board';
import { bestText, enter, entriesOf, isVerbs, mixName, mixOf, timed, type BoardId } from './boards';
import { allItems, decks, itemsIn, type Item } from './decks';
import type { GameId, GameProps, Result } from './engine';
import { Cannon } from './games/Cannon';
import { Choice } from './games/Choice';
import { Match } from './games/Match';
import { Rain } from './games/Rain';
import { Siege, SiegeHelp } from './games/Siege';
import { VerbSiege, VerbSiegeHelp } from './games/VerbSiege';
import { Tiles } from './games/Tiles';
import { confetti, FxLayer } from './fx';
import { storage, weakest, type DirSetting } from './mastery';
import { Bar, Face, Pair } from './parts';
import { sounds } from './sounds';
import { Table } from './Table';
import { VerbTable } from './VerbTable';
import '../../shared/ui/ui.css';
import './card-drill.css';

interface Game {
  id: GameId;
  name: string;
  about: string;
  /** Shown once, before the first round. A new id shows a changed hint again. */
  hintId: string;
  hint: string;
  Play: ComponentType<GameProps>;
  Help?: ComponentType;
}

const games: Game[] = [
  {
    id: 'choice', hintId: 'choice-15', name: tx('单选题', 'Quiz'), about: tx('答对 15 题', '15 right answers'), Play: Choice,
    hint: tx('在下面选出对应的，比谁更快答对 15 题。答错不算数。', 'Pick the match for the big sign. Be fast: 15 right answers, misses do not count.'),
  },
  {
    id: 'match', hintId: 'match-twice', name: tx('对对碰', 'Match'), about: tx('30 秒起，连对加时', '30 s, combos add time'), Play: Match,
    hint: tx('左右各点一个配成对，连对加时间。拖久没配的会亮起，配上算 2 次连击。', 'Tap one on each side to make a pair; combos add time. A pair left too long lights up and counts twice.'),
  },
  {
    id: 'tiles', hintId: 'tiles', name: tx('翻牌', 'Tiles'), about: tx('清空 8 对', 'Clear 8 pairs'), Play: Tiles,
    hint: tx('点中对应的两张牌，它们就会消失。60 秒内清空。', 'Tap two tiles that belong together and they vanish. Clear all in 60 seconds.'),
  },
  {
    id: 'rain', hintId: 'rain-low', name: tx('单词雨', 'Rain'), about: tx('3 条命，越来越密', '3 lives, ever denser'), Play: Rain,
    hint: tx('落地前点出答案，只能消最下面几张。连击越高，分越多。', 'Tap the answer before a card lands. Only the lowest few count; combos earn more.'),
  },
  {
    id: 'siege', hintId: 'siege-low', name: tx('守城战', 'Siege'), about: tx('90 秒起，难一点', '90 s and up, harder'), Play: Siege, Help: SiegeHelp,
    hint: tx('按顺序点出读音消灭敌人，先打最下面几个。金色增益随时能打。', 'Tap the sounds of an enemy in order, the lowest few first. Golden gifts can be hit any time.'),
  },
];

/** The games with room for long texts; in the siege, verbs are built from two pieces. */
const verbGames: Game[] = games.flatMap((g): Game[] => {
  if (g.id === 'match' || g.id === 'tiles') return [];
  if (g.id !== 'siege') return [g];
  const cannon: Game = {
    id: 'cannon', hintId: 'cannon', name: tx('变位大炮', 'Cannon'), about: tx('60 秒打蔬果', '60 s of fruit'), Play: Cannon,
    hint: tx('左右滑转盘，把对的变形转到中间，点炮管开炮。选错会卡壳。', 'Swipe the dial until the right form is in the middle, then tap the cannon. A wrong one jams it.'),
  };
  return [cannon, {
    ...g, hintId: 'siege-verbs-low', Play: VerbSiege, Help: VerbSiegeHelp,
    hint: tx('看英文，先点词干再点词尾。先打最下面几个，金色增益随时能打。', 'Read the English, tap the stem, then the ending. Lowest few first; golden gifts any time.'),
  }];
});

type View =
  | { at: 'home' }
  | { at: 'table' }
  | { at: 'boards' }
  | { at: 'play'; game: Game; only?: Item[] }
  | { at: 'result'; game: Game; result: Result; board?: BoardId; place: number };

const firstGroup = (deckId: string) => `${deckId}/${decks.find((d) => d.id === deckId)!.groups[0].id}`;

const boardOf = (id: GameId): BoardId => (id === 'tiles' && storage.get('faceDown', false) ? 'tiles-down' : id);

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
  const [seen, setSeen] = usePersistentState<string[]>(storage, 'hints', []);
  const [view, setView] = useState<View>({ at: 'home' });
  // A deck may drop or rename a group later; never end up with nothing to ask.
  const groups = useMemo(() => {
    const valid = savedGroups.filter((g) => allItems.some((i) => i.group === g));
    return valid.length ? valid : [firstGroup('hiragana')];
  }, [savedGroups]);
  const pool = useMemo(() => itemsIn(groups), [groups]);
  const mix = mixOf(groups);
  const verbs = isVerbs(mix);
  const offered = verbs ? verbGames : games;
  const look = `cd-app${verbs ? ' is-verbs' : ''}`;
  const home = () => setView({ at: 'home' });
  const play = (game: Game, only?: Item[]) => setView({ at: 'play', game, only });

  if (view.at === 'table') return verbs ? <VerbTable onBack={home} /> : <Table first={pool[0].deck} onBack={home} />;

  if (view.at === 'boards') {
    const names = (of: string) => {
      const list = (isVerbs(of) ? verbGames : games).map((g): [BoardId, string] => [g.id, g.name]);
      if (!isVerbs(of)) list.splice(3, 0, ['tiles-down', tx('翻牌（盖牌）', 'Tiles, face down')]);
      return list;
    };
    return <Boards mix={mix} names={names} onBack={home} />;
  }

  if (view.at === 'play') {
    const { game, only } = view;
    const done = (result: Result) => {
      // Practising misses is a different, easier round: it does not count.
      const board = only ? undefined : boardOf(game.id);
      const place = board ? enter(mix, board, result) : -1;
      const good = place === 0 || (result.right > 0 && result.right >= result.wrong * 4);
      sounds.end(good);
      if (good) confetti();
      setView({ at: 'result', game, result, board, place });
    };
    return (
      <div className={look}>
        <Bar title={only ? tx('练错的', 'Practise misses') : <>{game.name} <small className="cd-best">{bestText(mix, boardOf(game.id))}</small></>} onBack={home} />
        {seen.includes(game.hintId) ? (
          <game.Play pool={only ?? pool} around={pool} dir={dir} onDone={done} />
        ) : (
          <main className="cd-hint">
            <p>{game.hint}</p>
            <button type="button" className="ui-btn ui-btn--primary cd-big" onClick={() => setSeen([...seen, game.hintId])}>
              {tx('开始', 'Start')}
            </button>
            {game.Help && <game.Help />}
          </main>
        )}
      </div>
    );
  }

  if (view.at === 'result') {
    const { game, result, board, place } = view;
    const total = result.right + result.wrong;
    return (
      <div className={look}>
        <Bar title={game.name} onBack={home} />
        <main className="cd-scroll">
          {place === 0 && entriesOf(mix, board!).length > 1 && <p className="cd-record">{tx('新纪录', 'New record')}</p>}
          {game.id === 'siege' && (
            <p className="cd-record">{result.cleared ? tx('守住了！', 'You held the walls!') : tx('城破了', 'The walls fell')}</p>
          )}
          {board && timed(board) && !result.cleared && (
            <p className="cd-none">{tx('60 秒内没完成，这局不进排行榜。', 'Not finished in 60 seconds, so this round is not ranked.')}</p>
          )}
          <dl className="cd-numbers">
            {result.points !== undefined && <div><dt>{game.id === 'cannon' ? tx('打中', 'Hit') : tx('得分', 'Points')}</dt><dd>{result.points}</dd></div>}
            <div><dt>{game.id === 'rain' ? tx('消除', 'Cleared') : game.id === 'siege' ? tx('读对', 'Sounds') : tx('答对', 'Right')}</dt><dd>{result.right}</dd></div>
            {result.points === undefined && <div><dt>{tx('正确率', 'Accuracy')}</dt><dd>{total ? Math.round((result.right / total) * 100) : 0}%</dd></div>}
            <div>
              {timed(game.id)
                ? <><dt>{tx('用时', 'Time')}</dt><dd>{result.seconds.toFixed(1)}{tx(' 秒', ' s')}</dd></>
                : <><dt>{tx('最高连击', 'Best combo')}</dt><dd>{result.best}</dd></>}
            </div>
          </dl>
          {result.missed.length > 0 && (
            <>
              <h2 className="cd-label">{tx('这局错的', 'You missed')}</h2>
              <div className="cd-missed">
                {result.missed.map((i) => <Pair key={i.id} item={i} />)}
              </div>
              <button type="button" className="ui-btn ui-btn--primary cd-big" onClick={() => play(offered[0], result.missed)}>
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
          {board && (
            <section>
              <h2 className="cd-label">{tx('排行榜', 'Best rounds')} · {mixName(mix)}</h2>
              <Ranking mix={mix} id={board} mark={place} />
            </section>
          )}
        </main>
      </div>
    );
  }

  const active = decks.filter((d) => groups.some((g) => g.startsWith(`${d.id}/`)));
  const toggleDeck = (id: string) => {
    const rest = groups.filter((g) => !g.startsWith(`${id}/`));
    // Verbs are practised alone, so they replace the other decks and the other way round.
    const verbDeck = isVerbs(id);
    if (rest.length === groups.length) setGroups(verbs || verbDeck ? [firstGroup(id)] : [...groups, firstGroup(id)]);
    else if (rest.length) setGroups(rest);
  };
  const toggleGroup = (id: string) => {
    const rest = groups.filter((g) => g !== id);
    if (rest.length === groups.length) setGroups([...groups, id]);
    else if (rest.length) setGroups(rest);
  };
  const weak = weakest(pool, dir, verbs ? 3 : 6);
  const sample = pool[0];
  const faces = decks.find((d) => d.id === sample.deck)!.faces;
  const f = verbs ? faces[0].label : <Face item={sample} side="f" />;
  const b = verbs ? faces[1].label : <Face item={sample} side="b" />;
  const directions: [DirSetting, ReactNode][] = [
    ['f', <>{f} → {b}</>],
    ['b', <>{b} → {f}</>],
    ['mixed', tx('混合', 'Mixed')],
  ];
  return (
    <div className={look}>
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
          {offered.map((g) => (
            <button type="button" key={g.id} className={`cd-gamebtn cd-gamebtn--${g.id}`} onClick={() => play(g)}>
              <strong>{g.name}</strong>
              <span>{bestText(mix, g.id) ?? g.about}</span>
            </button>
          ))}
        </div>
        <button type="button" className="cd-weak" onClick={() => setView({ at: 'table' })}>
          <span className="cd-weak__label">{weak.length ? tx('最该练的', 'Needs practice') : tx('熟练度', 'Progress')}</span>
          <span className="cd-weak__list">{weak.map((i) => <Face key={i.id} item={i} side="f" />)}</span>
          <span aria-hidden="true">›</span>
        </button>
        <button type="button" className="cd-weak" onClick={() => setView({ at: 'boards' })}>
          <span className="cd-weak__label">{tx('排行榜', 'Best rounds')}</span>
          <span className="cd-weak__list" />
          <span aria-hidden="true">›</span>
        </button>
      </main>
    </div>
  );
}
