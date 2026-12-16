import { useState } from 'react';
import { Avatar } from './Avatar';
import { relationSentence } from './kinship';
import { t } from './i18n';
import { ALL_PEOPLE, childrenOf, dynastyLabel, nameOf, parentsOf, spousesOf } from './people';
import type { Person } from './types';

/** Person-centred family tree: parents above, spouses beside, children below. */

function Node({ p, onPick, big }: { p: Person; onPick: (id: string) => void; big?: boolean }) {
  return (
    <button type="button" className={`rc-node${big ? ' rc-node--big' : ''}`} onClick={() => onPick(p.id)}>
      <Avatar id={p.id} size={big ? 64 : 44} />
      <span className="rc-node__name">{nameOf(p.id)}</span>
      <span className="rc-node__years">
        {p.born}–{p.died}
      </span>
    </button>
  );
}

const SORTED = [...ALL_PEOPLE].sort((a, b) => a.born - b.born);

export function Tree({ start, onPerson }: { start: string; onPerson: (id: string) => void }) {
  const [center, setCenter] = useState(start);
  const [other, setOther] = useState('elizabethI');
  const parents = parentsOf(center);
  const spouses = spousesOf(center);
  const kids = childrenOf(center);

  return (
    <div className="rc-tree">
      <label className="rc-field">
        <span>{t('跳到', 'Go to')}</span>
        <select value={center} onChange={(e) => setCenter(e.target.value)}>
          {SORTED.map((x) => (
            <option key={x.id} value={x.id}>
              {t(`${x.name}（${dynastyLabel(x.dynasty)}，${x.born}）`, `${nameOf(x.id)} (${dynastyLabel(x.dynasty)}, ${x.born})`)}
            </option>
          ))}
        </select>
      </label>

      <div className="rc-tree__level">
        <div className="rc-tree__label">{t('父母', 'Parents')}</div>
        <div className="rc-tree__row">
          {parents.length ? parents.map((x) => <Node key={x.id} p={x} onPick={setCenter} />) : <span className="rc-muted">{t('未收录', 'Not recorded')}</span>}
        </div>
      </div>
      <div className="rc-tree__level rc-tree__level--center">
        <div className="rc-tree__row">
          <Node p={ALL_PEOPLE.find((x) => x.id === center)!} onPick={() => onPerson(center)} big />
          {spouses.length > 0 && (
            <div className="rc-tree__spouses">
              <div className="rc-tree__label">{t('配偶', 'Spouses')}</div>
              <div className="rc-tree__row">
                {spouses.map((x) => (
                  <Node key={x.id} p={x} onPick={setCenter} />
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="rc-tree__hint">{t('点中间的人看名片，点其他人换到他的族谱', 'Tap the middle person for their card, anyone else to move the tree to them')}</div>
      </div>
      <div className="rc-tree__level">
        <div className="rc-tree__label">{t('子女', 'Children')}</div>
        <div className="rc-tree__row">
          {kids.length ? kids.map((x) => <Node key={x.id} p={x} onPick={setCenter} />) : <span className="rc-muted">{t('无（或未收录）', 'None (or not recorded)')}</span>}
        </div>
      </div>

      <div className="rc-relq">
        <div className="rc-tree__label">{t('关系查询', 'How are they related?')}</div>
        <label className="rc-field">
          <span>{t(`${nameOf(center)}和`, `${nameOf(center)} and`)}</span>
          <select value={other} onChange={(e) => setOther(e.target.value)}>
            {SORTED.map((x) => (
              <option key={x.id} value={x.id}>
                {nameOf(x.id)}
              </option>
            ))}
          </select>
        </label>
        <div className="rc-relq__answer">{relationSentence(center, other)}</div>
        <div className="rc-relq__answer rc-muted">{relationSentence(other, center)}</div>
      </div>
    </div>
  );
}
