import { tx } from '../../shared/i18n';
import { entriesOf, scoreText, type BoardId } from './boards';
import { Bar } from './parts';

const day = (at: number) => {
  const d = new Date(at);
  return `${d.getMonth() + 1}/${d.getDate()}`;
};

/** The best rounds of one game; `mark` is the place of the round just played. */
export function Ranking({ id, mark = -1 }: { id: BoardId; mark?: number }) {
  const list = entriesOf(id);
  if (!list.length) return <p className="cd-none">{tx('还没有成绩', 'No results yet')}</p>;
  return (
    <ol className="cd-ranking">
      {list.map((e, i) => (
        <li key={e.at} className={i === mark ? 'is-mark' : ''}>
          <b>{i + 1}</b>
          <span>
            {scoreText(id, e.score)}
            {id === 'siege' && <small>{tx(`读对 ${e.right} 个音`, `${e.right} sounds`)}</small>}
            {id === 'rain' && <small>{tx(`消除 ${e.right} 张`, `${e.right} cards`)}</small>}
          </span>
          <time>{i === mark ? tx('这一局', 'This round') : day(e.at)}</time>
        </li>
      ))}
    </ol>
  );
}

export function Boards({ names, onBack }: { names: [BoardId, string][]; onBack: () => void }) {
  return (
    <div className="cd-app">
      <Bar title={tx('排行榜', 'Best rounds')} onBack={onBack} />
      <main className="cd-scroll">
        {names.map(([id, name]) => (
          <section key={id}>
            <h2 className="cd-label">{name}</h2>
            <Ranking id={id} />
          </section>
        ))}
      </main>
    </div>
  );
}
