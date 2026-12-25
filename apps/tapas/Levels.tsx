import { tx } from '../../shared/i18n';
import { Button } from '../../shared/ui';
import { CoinIcon, DishArt, ForkIcon, GuestArt, HateIcon, HeartIcon, PassIcon, StarIcon, TasteIcon } from './art';
import { DISH_IDS, DISHES, DRINK_FOR, type DishId } from './dishes';
import { LEVELS, starsFor, type LevelId } from './engine';

export const LEVEL_IDS: LevelId[] = [1, 2, 3, 4];

/** What a level is about, as one picture. */
const LEVEL_ICON: Record<LevelId, DishId> = { 1: 'gambas', 2: 'tinto', 3: 'jamon', 4: 'padron' };

const DRINKS = DISH_IDS.filter((d) => DRINK_FOR[d]);

const PICTURE_LABEL: Record<LevelId, string> = {
  1: tx('顾客吃到爱吃的会给小费，别的菜也吃，只是开心', 'Guests tip for what they love. They eat other dishes too, just with less joy'),
  2: tx('酒挨着配对的菜，顾客隔着酒也能吃到', 'Next to its match, a wine lets guests reach the food across the glass'),
  3: tx('绝配的两盘挨着放，旁边的顾客多给小费', 'Put a perfect pair side by side and the guests around it tip more'),
  4: tx('打叉的菜放在旁边，顾客浪费一把叉子，还要扣钱', 'Next to a dish they cross out, guests waste a fork and you pay for it'),
};

/** A guest who loves meat, and what they think of the dish that flies to them. */
function SceneGuest({ loves, coins }: { loves: boolean; coins: number }) {
  return (
    <span className="tp-scene__cell">
      <GuestArt look={1} mood={loves ? 'delighted' : 'pleased'} />
      <span className="tp-scene__want">
        <TasteIcon taste="meat" />
      </span>
      <span className="tp-scene__face">{loves ? '😍' : '😊'}</span>
      <span className="tp-scene__coins">
        {Array.from({ length: coins }, (_, i) => (
          <CoinIcon key={i} />
        ))}
      </span>
    </span>
  );
}

/** Level 1: the favourite earns a tip, any other dish is eaten too but earns none. */
function TasteScenes() {
  return (['jamon', 'padron'] as const).map((dish) => {
    const loves = DISHES[dish].taste === 'meat';
    return (
      <div key={dish} className="tp-scene tp-scene--two">
        <span className="tp-scene__cell">
          <DishArt id={dish} />
          <span className="tp-scene__want">
            <TasteIcon taste={DISHES[dish].taste} />
          </span>
        </span>
        <SceneGuest loves={loves} coins={loves ? 1 : 0} />
        <span className="tp-scene__fly">
          <DishArt id={dish} />
        </span>
      </div>
    );
  });
}

/** Level 4: what a guest crosses out wastes a fork and costs money; anything else is fine. */
function PickyScenes() {
  return (['jamon', 'padron'] as const).map((dish) => {
    const bad = dish === 'padron';
    return (
      <div key={dish} className="tp-scene tp-scene--two">
        <span className="tp-scene__cell">
          <DishArt id={dish} />
          <span className="tp-scene__want">
            <TasteIcon taste={DISHES[dish].taste} />
          </span>
        </span>
        <span className="tp-scene__cell">
          <GuestArt look={3} mood={bad ? 'angry' : 'pleased'} />
          <span className="tp-scene__want">
            <HateIcon taste="veg" />
          </span>
          <span className="tp-scene__face">{bad ? '😖' : '😊'}</span>
          <span className="tp-scene__fork">
            <ForkIcon state={bad ? 'bad' : 'eaten'} />
          </span>
          {bad && (
            <span className="tp-scene__coins tp-scene__coins--lost">
              −<CoinIcon />
            </span>
          )}
        </span>
        <span className="tp-scene__fly">
          <DishArt id={dish} />
        </span>
      </div>
    );
  });
}

/** Level 2: food reaches a guest across the drink. Level 3: two dishes that go together earn more. */
function PairScene({ pairs }: { pairs: boolean }) {
  return (
    <>
      <div className={pairs ? 'tp-scene tp-scene--pair' : 'tp-scene'}>
        <span className="tp-scene__cell">
          <DishArt id={pairs ? 'pan' : 'jamon'} />
        </span>
        <span className="tp-scene__cell">
          <DishArt id={pairs ? 'jamon' : 'tinto'} />
        </span>
        <SceneGuest loves coins={pairs ? 2 : 1} />
        <span className="tp-scene__link">{pairs ? <HeartIcon /> : <PassIcon />}</span>
        {!pairs && <i className="tp-scene__line" />}
        <span className={pairs ? 'tp-scene__fly tp-scene__fly--near' : 'tp-scene__fly'}>
          <DishArt id="jamon" />
        </span>
      </div>
      <div className="tp-matches">
        {pairs &&
          (['jamon', 'gambas'] as const).map((d) => (
            <span key={d}>
              <DishArt id="pan" />
              <HeartIcon />
              <DishArt id={d} />
            </span>
          ))}
        {DRINKS.map((d) => (
          <span key={d}>
            <DishArt id={d} />
            {pairs ? <HeartIcon /> : <PassIcon />}
            <TasteIcon taste={DRINK_FOR[d]!} />
          </span>
        ))}
      </div>
    </>
  );
}

/** Shows what is new in a level without a word, the way it looks on the board. */
export function LevelPicture({ level, onClose }: { level: LevelId; onClose: () => void }) {
  return (
    <div className="tp-veil" role="dialog" aria-modal="true" aria-label={PICTURE_LABEL[level]} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="tp-bill tp-picture">
        <div role="img" aria-label={PICTURE_LABEL[level]}>
          {level === 1 ? <TasteScenes /> : level === 4 ? <PickyScenes /> : <PairScene pairs={LEVELS[level].pairs} />}
        </div>
        <Button variant="primary" className="tp-again" autoFocus aria-label={tx("开始", 'Start')} onClick={onClose}>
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
    <div className="tp-veil" role="dialog" aria-modal="true" aria-label={tx("重新开始", 'Restart')} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="tp-bill tp-ask">
        <p>{tx(<>重新开始，选一关{losing !== null && <small>这局的 €{losing} 不会保留</small>}</>, <>Restart from a level{losing !== null && <small>The €{losing} of this game will be lost</small>}</>)}</p>
        <div className="tp-levels">
          {LEVEL_IDS.map((level) => {
            const open = isOpen(level);
            const stars = starsFor(bestOf(level), level);
            return (
              <button key={level} type="button" className={level === current ? 'tp-level tp-level--now' : 'tp-level'} disabled={!open} onClick={() => onPick(level)}>
                <b>{tx(<>第 {level} 关</>, <>Level {level}</>)}</b>
                <span className="tp-level__art">
                  <DishArt id={LEVEL_ICON[level]} />
                  {level === 3 && <HeartIcon />}
                  {level === 4 && <HateIcon taste="veg" />}
                </span>
                {open ? (
                  <span className="tp-level__stars" role="img" aria-label={tx(`最高 ${stars} 颗星`, `Best: ${stars} stars`)}>
                    {LEVELS[level].stars.map((s, i) => (
                      <StarIcon key={s} on={i < stars} />
                    ))}
                  </span>
                ) : (
                  <small>{tx('上一关一颗星', 'One star in the last level')}</small>
                )}
              </button>
            );
          })}
        </div>
        <Button autoFocus onClick={onClose}>{tx('返回', 'Back')}</Button>
      </div>
    </div>
  );
}
