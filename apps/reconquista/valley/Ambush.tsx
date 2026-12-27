import type { CSSProperties } from 'react';
import { tx } from '../../../shared/i18n';
import { Face } from '../DieView';
import { BrokenDie } from './BrokenDie';

/** Arrows: where each one comes from, and when. */
const ARROWS = [
  { x: -92, y: -46, turn: 27, wait: 0 },
  { x: 92, y: -50, turn: 151, wait: 70 },
  { x: -86, y: -8, turn: 5, wait: 150 },
  { x: 88, y: -12, turn: 172, wait: 210 },
  { x: -58, y: -66, turn: 49, wait: 280 },
  { x: 60, y: -64, turn: 133, wait: 330 },
];

/** Arrows fly down from both sides of the gorge and break the die for good. `own`: it is the player's. */
export function Ambush({ face, own }: { face: number; own: boolean }) {
  return (
    <div className={`rq-ambush${own ? ' rq-ambush--own' : ''}`} role="img" aria-label={own ? tx('中了埋伏，失去一颗骰子', 'Ambushed: you lose a die') : tx('伏击成功，敌人少一颗骰子', 'Ambush: the enemy loses a die')}>
      <svg className="rq-ambush__rocks" viewBox="0 0 200 130" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,0H46L34,28L52,54L36,86L50,130H0Z" />
        <path d="M200,0H154L166,30L148,58L164,88L150,130H200Z" />
      </svg>
      <div className="rq-ambush__die">
        <span>
          <Face face={face} />
        </span>
        <BrokenDie face={face} own={own} />
      </div>
      {ARROWS.map((a) => (
        <svg key={a.wait} className="rq-ambush__arrow" viewBox="-14 -4 28 8" style={{ '--x': `${a.x}px`, '--y': `${a.y}px`, '--turn': `${a.turn}deg`, '--wait': `${a.wait}ms` } as CSSProperties} aria-hidden="true">
          <path d="M-12,0H9M-12,-3L-8,0L-12,3" />
          <path d="M14,0L7,-3V3Z" />
        </svg>
      ))}
      <b>{own ? tx('中伏！骰子 −1', 'Ambushed! −1 die') : tx('伏击！绿骰 −1', 'Ambush! −1 green die')}</b>
    </div>
  );
}
