import type { ReactNode } from 'react';
import { GoodName } from './GoodStory';

/** One good in the two-column list: name, price and what can be tapped. Opened, it takes the full width and tells the rest. */
export function GoodTile({ emoji, name, open, onToggle, chips, price, children, more }: { emoji: string; name: string; open: boolean; onToggle: () => void; chips?: ReactNode; price: ReactNode; children?: ReactNode; more: ReactNode }) {
  return (
    <div className={open ? 'xs-tile xs-tile--open' : 'xs-tile'}>
      <GoodName emoji={emoji} name={name} open={open} onToggle={onToggle} />
      {chips && <div className="xs-tile__chips">{chips}</div>}
      <div className="xs-tile__price">{price}</div>
      {children}
      {open && <div className="xs-tile__more">{more}</div>}
    </div>
  );
}
