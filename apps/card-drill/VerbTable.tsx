import { useState } from 'react';
import { tx } from '../../shared/i18n';
import { allItems, decks, type Item } from './decks';
import { markKnown, unfamiliarity } from './mastery';
import { Bar, Face, Pair } from './parts';
import { look, Score } from './Table';

const deck = decks.find((d) => d.verbs)!;
const items = allItems.filter((i) => i.deck === deck.id);
const verbs = [...new Set(items.map((i) => i.form!.verb))];
const formsOf = (verb: string, tense: string) =>
  items.filter((i) => i.form!.verb === verb && i.form!.tense === tense).sort((a, b) => a.form!.person - b.form!.person);

/** Verbs down, tenses across: shows whether a verb or a whole tense is the weak spot. */
export function VerbTable({ onBack }: { onBack: () => void }) {
  const [verb, setVerb] = useState<string>();
  const [open, setOpen] = useState<Item>();
  const [, refresh] = useState(0);
  const cell = (name: string, tense: string) => {
    const known = formsOf(name, tense).flatMap((i) => unfamiliarity(i.id, 'mixed') ?? []);
    const mean = known.length ? known.reduce((a, b) => a + b, 0) / known.length : undefined;
    return <td key={tense} className={`is-${look(mean)}`}>{known.length}/6</td>;
  };
  return (
    <div className="cd-app is-verbs">
      <Bar title={verb ?? tx('熟练度', 'Progress')} onBack={verb ? () => { setVerb(undefined); setOpen(undefined); } : onBack} />
      <main className="cd-scroll">
        <p className="cd-legend">
          <span className="is-weak">{tx('生', 'Weak')}</span>
          <span className="is-learning">{tx('在练', 'Learning')}</span>
          <span className="is-known">{tx('熟', 'Known')}</span>
          <span className="is-new">{tx('没练过', 'New')}</span>
        </p>
        {verb ? deck.groups.map((g) => (
          <section key={g.id}>
            <h2 className="cd-label">{g.name}</h2>
            <div className="cd-cells cd-cells--verbs">
              {formsOf(verb, g.id).map((i) => (
                <button
                  type="button"
                  key={i.id}
                  className={`cd-cell is-${look(unfamiliarity(i.id, 'mixed'))}`}
                  aria-pressed={open === i}
                  onClick={() => setOpen(open === i ? undefined : i)}
                >
                  <Face item={i} side="f" />
                  <span lang="en" className="cd-face--b">{i.back.split(' (')[0]}</span>
                </button>
              ))}
            </div>
          </section>
        )) : (
          <>
            <p className="cd-none">{tx('数字是练过几个人称。点动词看每个变位。', 'Numbers: persons practised. Tap a verb for its forms.')}</p>
            <table className="cd-verbs">
              <thead>
                <tr><td />{deck.groups.map((g) => <th key={g.id} scope="col">{g.name}</th>)}</tr>
              </thead>
              <tbody>
                {verbs.map((name) => (
                  <tr key={name}>
                    <th scope="row"><button type="button" lang="es" onClick={() => setVerb(name)}>{name}</button></th>
                    {deck.groups.map((g) => cell(name, g.id))}
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </main>
      {open && (
        <div className="cd-detail">
          <div>
            <strong><Pair item={open} /></strong>
            <Score item={open} dir="f" label={deck.faces[0].label} />
            <Score item={open} dir="b" label={deck.faces[1].label} />
          </div>
          <button type="button" className="ui-btn cd-big" onClick={() => { markKnown(open.id); refresh((n) => n + 1); }}>
            {tx('标为已会', 'Mark known')}
          </button>
        </div>
      )}
    </div>
  );
}
