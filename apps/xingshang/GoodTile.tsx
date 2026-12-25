import { tx } from '../../shared/i18n';
import type { ReactNode } from 'react';

interface Props {
  emoji: string;
  name: string;
  open: boolean;
  onToggle: () => void;
  chips?: ReactNode;
  price: ReactNode;
  children?: ReactNode;
  more: ReactNode;
  /** None left: the name turns grey. */
  gone?: boolean;
  /** Tapping the name and prices does this; the story below keeps its own switch. */
  tap?: { act: string; free: boolean; onTap: () => void };
}

/** One good in the two-column list: name, price and what can be tapped, with the switch for the rest at the very bottom. Opened, it takes the full width. */
export function GoodTile({ emoji, name, open, onToggle, chips, price, children, more, gone, tap }: Props) {
  return (
    <div className={open ? 'xs-tile xs-tile--open' : 'xs-tile'}>
      <div className="xs-tile__head">
        <b className={gone ? 'xs-muted' : undefined}>
          <span aria-hidden>{emoji}</span> {name}
        </b>
        {chips && <div className="xs-tile__chips">{chips}</div>}
        <div className="xs-tile__price">{price}</div>
        {tap && <button type="button" className="xs-tile__tap" aria-label={tap.act} disabled={!tap.free} onClick={tap.onTap} />}
      </div>
      {children}
      {open && <div className="xs-tile__more">{more}</div>}
      <button type="button" className="xs-tile__toggle" aria-expanded={open} aria-label={tx(`${name}的介绍`, `About ${name}`)} onClick={onToggle}>
        {open ? tx('收起 ▴', 'Close ▴') : tx('介绍 ▾', 'About ▾')}
      </button>
    </div>
  );
}
