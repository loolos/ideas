import { useState } from 'react';
import { Avatar } from './Avatar';
import { relationSentence } from './kinship';
import { ALL_PEOPLE, DYNASTY_LABEL, childrenOf, parentsOf, person, spousesOf } from './people';
import type { Person } from './types';

/** Person-centred family tree: parents above, spouses beside, children below. */

function Node({ p, onPick, big }: { p: Person; onPick: (id: string) => void; big?: boolean }) {
  return (
    <button type="button" className={`rc-node${big ? ' rc-node--big' : ''}`} onClick={() => onPick(p.id)}>
      <Avatar id={p.id} size={big ? 64 : 44} />
      <span className="rc-node__name">{p.name}</span>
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
  const p = person(center);
  const parents = parentsOf(center);
  const spouses = spousesOf(center);
  const kids = childrenOf(center);

  return (
    <div className="rc-tree">
      <label className="rc-field">
        <span>跳到</span>
        <select value={center} onChange={(e) => setCenter(e.target.value)}>
          {SORTED.map((x) => (
            <option key={x.id} value={x.id}>
              {x.name}（{DYNASTY_LABEL[x.dynasty]}，{x.born}）
            </option>
          ))}
        </select>
      </label>

      <div className="rc-tree__level">
        <div className="rc-tree__label">父母</div>
        <div className="rc-tree__row">
          {parents.length ? parents.map((x) => <Node key={x.id} p={x} onPick={setCenter} />) : <span className="rc-muted">未收录</span>}
        </div>
      </div>
      <div className="rc-tree__level rc-tree__level--center">
        <div className="rc-tree__row">
          <Node p={p} onPick={() => onPerson(center)} big />
          {spouses.length > 0 && (
            <div className="rc-tree__spouses">
              <div className="rc-tree__label">配偶</div>
              <div className="rc-tree__row">
                {spouses.map((x) => (
                  <Node key={x.id} p={x} onPick={setCenter} />
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="rc-tree__hint">点中间的人看名片，点其他人换到他的族谱</div>
      </div>
      <div className="rc-tree__level">
        <div className="rc-tree__label">子女</div>
        <div className="rc-tree__row">
          {kids.length ? kids.map((x) => <Node key={x.id} p={x} onPick={setCenter} />) : <span className="rc-muted">无（或未收录）</span>}
        </div>
      </div>

      <div className="rc-relq">
        <div className="rc-tree__label">关系查询</div>
        <label className="rc-field">
          <span>{p.name}和</span>
          <select value={other} onChange={(e) => setOther(e.target.value)}>
            {SORTED.map((x) => (
              <option key={x.id} value={x.id}>
                {x.name}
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
