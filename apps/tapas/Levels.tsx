import { tx } from '../../shared/i18n';
import { Button } from '../../shared/ui';
import { ChatIcon, CoinIcon, DishArt, ForkIcon, GuestArt, HateIcon, HeartIcon, PassIcon, StarIcon, TasteIcon } from './art';
import { DISH_IDS, DISHES, DRINK_FOR, type DishId } from './dishes';
import { LEVELS, starsFor, type LevelId } from './engine';

export const LEVEL_IDS: LevelId[] = [1, 2, 3, 4, 5];

/** What a level is about, as one picture. */
const LEVEL_ICON: Record<LevelId, DishId> = { 1: 'gambas', 2: 'tinto', 3: 'jamon', 4: 'padron', 5: 'paella' };

const DRINKS = DISH_IDS.filter((d) => DRINK_FOR[d]);

const PICTURE_LABEL: Record<LevelId, string> = {
  1: tx('顾客吃到爱吃的会给小费，别的菜也吃，只是开心', 'Guests tip for what they love. They eat other dishes too, just with less joy'),
  2: tx('酒挨着配对的菜，顾客隔着酒也能吃到', 'Next to its match, a wine lets guests reach the food across the glass'),
  3: tx('绝配的两盘挨着放，旁边的顾客多给小费', 'Put a perfect pair side by side and the guests around it tip more'),
  4: tx('打叉的菜放在旁边，顾客浪费一把叉子，还要扣钱', 'Next to a dish they cross out, guests waste a fork and you pay for it'),
  5: tx('一大锅海鲜饭，周围八格的顾客都能吃到，讨厌海鲜的也躲不开。相邻的顾客边吃边聊，多给小费', 'One big paella feeds the guests in all eight places around it, and those who dislike seafood cannot avoid it. Guests side by side chat over it and tip more'),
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

/** Level 5: one pan feeds everybody around it, also diagonally. Those side by side chat and tip more. */
function PanScene() {
  const around: Record<number, 'loves' | 'likes' | 'hates'> = { 0: 'loves', 2: 'hates', 3: 'likes', 7: 'likes', 8: 'loves' };
  return (
    <div className="tp-scene tp-scene--pan">
      {Array.from({ length: 9 }, (_, i) => {
        const mood = around[i];
        return (
          <span key={i} className="tp-scene__cell">
            {i === 4 && <DishArt id="paella" />}
            {mood && (
              <>
                <GuestArt look={i + 1} mood={mood === 'hates' ? 'angry' : mood === 'loves' ? 'delighted' : 'pleased'} />
                {mood !== 'likes' && <span className="tp-scene__want">{mood === 'hates' ? <HateIcon taste="sea" /> : <TasteIcon taste="sea" />}</span>}
                <span className="tp-scene__face">{{ hates: '😖', loves: '😍', likes: '😊' }[mood]}</span>
                {/* Everybody but the one who hates it sits next to somebody else, so both of them tip. */}
                {mood !== 'hates' && <CoinIcon />}
              </>
            )}
          </span>
        );
      })}
      {['left', 'low'].map((spot) => (
        <span key={spot} className={`tp-scene__chat tp-scene__chat--${spot}`}>
          <ChatIcon />
        </span>
      ))}
      <i className="tp-scene__wave" />
    </div>
  );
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
          {level === 1 ? <TasteScenes /> : level === 4 ? <PickyScenes /> : level === 5 ? <PanScene /> : <PairScene pairs={LEVELS[level].pairs} />}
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

interface PageProps {
  /** Income that would be lost, or null when nothing is at stake. */
  losing: number | null;
  /** The level to play next; its card glows. */
  next: LevelId;
  bestOf: (level: LevelId) => number;
  isOpen: (level: LevelId) => boolean;
  onPick: (level: LevelId) => void;
  onClose: () => void;
}

/** All levels on a page of their own: any level that is open can be played again. */
export function LevelsPage({ losing, next, bestOf, isOpen, onPick, onClose }: PageProps) {
  return (
    <div className="tp-levels" role="dialog" aria-modal="true" aria-label={tx('选关', 'Levels')}>
      <header>
        <button type="button" className="tp-icon-btn" aria-label={tx('返回', 'Back')} onClick={onClose}>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <h2>{tx('选关', 'Levels')}</h2>
        {losing !== null && <small>{tx(`这局的 €${losing} 不会保留`, `This game’s €${losing} will be lost`)}</small>}
      </header>
      <ol>
        {LEVEL_IDS.map((level) => {
          const open = isOpen(level);
          const best = bestOf(level);
          const stars = starsFor(best, level);
          return (
            <li key={level}>
              <button type="button" className={level === next ? 'tp-level tp-level--next' : 'tp-level'} disabled={!open} autoFocus={level === next} onClick={() => onPick(level)}>
                <span className="tp-level__art">
                  <DishArt id={LEVEL_ICON[level]} />
                  {level === 3 && <HeartIcon />}
                  {level === 4 && <HateIcon taste="veg" />}
                </span>
                <span className="tp-level__name">
                  <b>{tx(<>第 {level} 关</>, <>Level {level}</>)}</b>
                  <small>
                    {!open
                      ? tx(`第 ${level - 1} 关拿一颗星解锁`, `Earn a star in level ${level - 1}`)
                      : best >= LEVELS[level].perfect
                        ? `€${best} · Perfect`
                        : best > 0
                          ? tx(`最好 €${best}`, `Best €${best}`)
                          : tx('还没玩过', 'Not played yet')}
                  </small>
                </span>
                {open ? (
                  <span className="tp-level__stars" role="img" aria-label={tx(`最高 ${stars} 颗星`, `Best: ${stars} stars`)}>
                    {LEVELS[level].stars.map((s, i) => (
                      <StarIcon key={s} on={i < stars} />
                    ))}
                  </span>
                ) : (
                  <svg className="tp-level__lock" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8 11V7.5a4 4 0 0 1 8 0V11" fill="none" stroke="currentColor" strokeWidth="2.4" />
                    <rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor" />
                  </svg>
                )}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
