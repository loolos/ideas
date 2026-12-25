import { useState } from 'react';
import { tx } from '../../shared/i18n';
import { createStorage, usePersistentState } from '../../shared/storage';
import { AppShell } from '../../shared/ui';
import { newGame, type Game } from './engine';
import { LEVEL_IDS, LEVELS, type LevelId } from './levels';
import { MapView } from './MapView';
import { Play, Stars } from './Play';
import './reconquista.css';

const storage = createStorage('reconquista');

/** Best result per level: the month it was won in. */
type Best = Partial<Record<LevelId, number>>;

export function App() {
  const [game, setGame] = usePersistentState<Game | null>(storage, 'game-v1', null);
  const [best, setBest] = usePersistentState<Best>(storage, 'best-v1', {});
  const [seen, setSeen] = usePersistentState<string[]>(storage, 'hints-v1', []);
  const [open, setOpen] = useState(false);

  const change = (g: Game) => {
    setGame(g);
    if (g.result === 'won') setBest((b) => ({ ...b, [g.level]: Math.min(b[g.level] ?? Infinity, g.month) }));
  };
  const start = (level: LevelId) => {
    setGame(newGame(level));
    setOpen(true);
  };

  if (game && open) {
    return <Play game={game} seen={seen} onSeen={setSeen} onChange={change} onRestart={() => start(game.level)} onMenu={() => setOpen(false)} />;
  }

  return (
    <AppShell title={tx('骰定半岛', 'Dice of Iberia')}>
      <div className="rq-menu">
        {LEVEL_IDS.map((id, i) => (
          <LevelCard
            key={id}
            id={id}
            number={i + 1}
            best={best[id]}
            saved={game?.level === id && !game.result ? game : null}
            onStart={() => start(id)}
            onResume={() => setOpen(true)}
          />
        ))}
      </div>
    </AppShell>
  );
}

interface CardProps {
  id: LevelId;
  number: number;
  best?: number;
  saved: Game | null;
  onStart: () => void;
  onResume: () => void;
}

function LevelCard({ id, number, best, saved, onStart, onResume }: CardProps) {
  const level = LEVELS[id];
  const [fresh] = useState(() => newGame(id));
  return (
    <section className="rq-level">
      <MapView game={saved ?? fresh} />
      <div className="rq-level__text">
        <h2>
          {number}. {level.name} <small>{level.years}</small>
        </h2>
        <p>
          {tx(`你是${level.me}。${level.goal}，限 ${level.months} 个月。`, `You lead the ${level.me}. ${level.goal} within ${level.months} months.`)}
        </p>
        {best !== undefined && (
          <p className="rq-level__best">
            <Stars level={id} month={best} /> {tx(`最快 ${best} 个月`, `Best: ${best} months`)}
          </p>
        )}
        <div className="rq-level__go">
          {saved && (
            <button type="button" className="rq-btn rq-btn--main" onClick={onResume}>
              {tx(`继续（第 ${saved.month} 月）`, `Continue (month ${saved.month})`)}
            </button>
          )}
          <button type="button" className={saved ? 'rq-btn' : 'rq-btn rq-btn--main'} onClick={onStart}>
            {saved ? tx('重新开始', 'Start over') : tx('开始', 'Start')}
          </button>
        </div>
      </div>
    </section>
  );
}
