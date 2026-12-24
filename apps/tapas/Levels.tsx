import { Button } from '../../shared/ui';
import { CoinIcon, DishArt, GuestArt, HeartIcon, PassIcon, StarIcon, TasteIcon } from './art';
import { DRINK_FOR, DISH_IDS, type DishId } from './dishes';
import { LEVELS, starsFor, type LevelId } from './engine';

export const LEVEL_IDS: LevelId[] = [1, 2, 3];

/** What a level is about, as one picture. */
const LEVEL_ICON: Record<LevelId, DishId> = { 1: 'gambas', 2: 'tinto', 3: 'jamon' };

const DRINKS = DISH_IDS.filter((d) => DRINK_FOR[d]);

/**
 * Shows what is new in a level without a word, the way it looks on the board.
 * Level 2: food reaches a guest across the drink. Level 3: two dishes that go together earn more.
 */
export function LevelPicture({ level, onClose }: { level: LevelId; onClose: () => void }) {
  const pairs = LEVELS[level].pairs;
  const label = pairs
    ? '绝配的两盘挨着放，旁边的顾客多给小费'
    : '酒挨着配对的菜，顾客隔着酒也能吃到';
  return (
    <div className="tp-veil" role="dialog" aria-modal="true" aria-label={label} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="tp-bill tp-picture">
        <div className={pairs ? 'tp-scene tp-scene--pair' : 'tp-scene'} role="img" aria-label={label}>
          <span className="tp-scene__cell">
            <DishArt id={pairs ? 'pan' : 'jamon'} />
          </span>
          <span className="tp-scene__cell">
            <DishArt id={pairs ? 'jamon' : 'tinto'} />
          </span>
          <span className="tp-scene__cell">
            <GuestArt look={1} mood="delighted" />
            <span className="tp-scene__want">
              <TasteIcon taste="meat" />
            </span>
            <span className="tp-scene__face">😍</span>
            <span className="tp-scene__coins">
              <CoinIcon />
              {pairs && <CoinIcon />}
            </span>
          </span>
          <span className="tp-scene__link">{pairs ? <HeartIcon /> : <PassIcon />}</span>
          {!pairs && <i className="tp-scene__line" />}
          <span className={pairs ? 'tp-scene__fly tp-scene__fly--near' : 'tp-scene__fly'}>
            <DishArt id="jamon" />
          </span>
        </div>
        <div className="tp-matches" aria-hidden="true">
          {pairs && (
            <>
              <span>
                <DishArt id="pan" />
                <HeartIcon />
                <DishArt id="jamon" />
              </span>
              <span>
                <DishArt id="pan" />
                <HeartIcon />
                <DishArt id="gambas" />
              </span>
            </>
          )}
          {DRINKS.map((d) => (
            <span key={d}>
              <DishArt id={d} />
              {pairs ? <HeartIcon /> : <PassIcon />}
              <TasteIcon taste={DRINK_FOR[d]!} />
            </span>
          ))}
        </div>
        <Button variant="primary" className="tp-again" autoFocus aria-label="开始" onClick={onClose}>
          <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
            <path d="M7 4.5v15l12-7.5z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          </svg>
        </Button>
      </div>
    </div>
  );
}

interface PickerProps {
  /** Income that would be lost, or null when nothing is at stake. */
  losing: number | null;
  current: LevelId;
  bestOf: (level: LevelId) => number;
  isOpen: (level: LevelId) => boolean;
  onPick: (level: LevelId) => void;
  onClose: () => void;
}

/** Starting again: choose any level that is open already. */
export function LevelPicker({ losing, current, bestOf, isOpen, onPick, onClose }: PickerProps) {
  return (
    <div className="tp-veil" role="dialog" aria-modal="true" aria-label="重新开始" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="tp-bill tp-ask">
        <p>重新开始，选一关{losing !== null && <small>这局的 €{losing} 不会保留</small>}</p>
        <div className="tp-levels">
          {LEVEL_IDS.map((level) => {
            const open = isOpen(level);
            const stars = starsFor(bestOf(level), level);
            return (
              <button key={level} type="button" className={level === current ? 'tp-level tp-level--now' : 'tp-level'} disabled={!open} onClick={() => onPick(level)}>
                <b>第 {level} 关</b>
                <span className="tp-level__art">
                  <DishArt id={LEVEL_ICON[level]} />
                  {level === 3 && <HeartIcon />}
                </span>
                {open ? (
                  <span className="tp-level__stars" role="img" aria-label={`最高 ${stars} 颗星`}>
                    {LEVELS[level].stars.map((s, i) => (
                      <StarIcon key={s} on={i < stars} />
                    ))}
                  </span>
                ) : (
                  <small>上一关一颗星</small>
                )}
              </button>
            );
          })}
        </div>
        <Button autoFocus onClick={onClose}>
          返回
        </Button>
      </div>
    </div>
  );
}
