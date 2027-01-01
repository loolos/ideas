import { useState } from 'react';
import { tx } from '../../shared/i18n';
import { allItems, decks, type Item } from './decks';
import { clearMastery, markKnown, recOf, unfamiliarity, WEAK, type Dir } from './mastery';
import { Bar, Face, Pair } from './parts';

export const look = (e: number | undefined) => {
  if (e === undefined) return 'new';
  if (e >= 0.5) return 'weak';
  return e >= WEAK ? 'learning' : 'known';
};

export function Score({ item, dir, label }: { item: Item; dir: Dir; label?: string }) {
  const rec = recOf(item.id, dir);
  const from = label ?? <Face item={item} side={dir} />;
  return (
    <span>
      {tx('看', 'From')} {from}{tx('：', ': ')}
      {rec ? tx(`对 ${rec.right}，错 ${rec.wrong}`, `${rec.right} right, ${rec.wrong} wrong`) : tx('没练过', 'not yet')}
    </span>
  );
}

/** Every card of a deck, coloured by how well it is known. */
export function Table({ first, onBack }: { first: string; onBack: () => void }) {
  const [deckId, setDeckId] = useState(first);
  const [open, setOpen] = useState<Item>();
  const [sure, setSure] = useState(false);
  const [, refresh] = useState(0);
  const signs = decks.filter((d) => !d.verbs);
  const deck = decks.find((d) => d.id === deckId)!;
  return (
    <div className="cd-app">
      <Bar title={tx('熟练度', 'Progress')} onBack={onBack} />
      <main className="cd-scroll">
        <div className="cd-segment">
          {signs.map((d) => (
            <button type="button" key={d.id} aria-pressed={d.id === deckId} onClick={() => { setDeckId(d.id); setOpen(undefined); }}>
              {d.name}
            </button>
          ))}
        </div>
        <p className="cd-legend">
          <span className="is-weak">{tx('生', 'Weak')}</span>
          <span className="is-learning">{tx('在练', 'Learning')}</span>
          <span className="is-known">{tx('熟', 'Known')}</span>
          <span className="is-new">{tx('没练过', 'New')}</span>
        </p>
        {deck.groups.map((group) => (
          <section key={group.id}>
            <h2 className="cd-label">{group.name}</h2>
            <div className="cd-cells">
              {allItems.filter((i) => i.group === `${deck.id}/${group.id}`).map((i) => (
                <button
                  type="button"
                  key={i.id}
                  className={`cd-cell is-${look(unfamiliarity(i.id, 'mixed'))}`}
                  aria-pressed={open === i}
                  onClick={() => setOpen(open === i ? undefined : i)}
                >
                  <Face item={i} side="f" />
                  <Face item={i} side="b" />
                </button>
              ))}
            </div>
          </section>
        ))}
        <button
          type="button"
          className="ui-btn ui-btn--danger cd-clear"
          onClick={() => {
            if (sure) clearMastery();
            setSure(!sure);
          }}
        >
          {sure ? tx('再点一次，清空全部记录', 'Tap again to erase all progress') : tx('清空记录', 'Erase progress')}
        </button>
      </main>
      {open && (
        <div className="cd-detail">
          <div>
            <strong><Pair item={open} /></strong>
            <Score item={open} dir="f" />
            <Score item={open} dir="b" />
          </div>
          <button type="button" className="ui-btn cd-big" onClick={() => { markKnown(open.id); refresh((n) => n + 1); }}>
            {tx('标为已会', 'Mark known')}
          </button>
        </div>
      )}
    </div>
  );
}
