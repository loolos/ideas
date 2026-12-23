import type { ReactNode } from 'react';

/** One good in the two-column list: name, price and what can be tapped, with the switch for the rest at the very bottom. Opened, it takes the full width. */
export function GoodTile({ emoji, name, open, onToggle, chips, price, children, more }: { emoji: string; name: string; open: boolean; onToggle: () => void; chips?: ReactNode; price: ReactNode; children?: ReactNode; more: ReactNode }) {
  return (
    <div className={open ? 'xs-tile xs-tile--open' : 'xs-tile'}>
      <b className="xs-tile__name">
        <span aria-hidden>{emoji}</span> {name}
      </b>
      {chips && <div className="xs-tile__chips">{chips}</div>}
      <div className="xs-tile__price">{price}</div>
      {children}
      {open && <div className="xs-tile__more">{more}</div>}
      <button type="button" className="xs-tile__toggle" aria-expanded={open} aria-label={`${name}的介绍`} onClick={onToggle}>
        {open ? '收起 ▴' : '介绍 ▾'}
      </button>
    </div>
  );
}
