import { tx } from '../../shared/i18n';
import { useEffect } from 'react';
import { Button } from '../../shared/ui';
import { DishArt, TasteIcon } from './art';
import { DISH_IDS, DISHES, partnersOf, type DishId } from './dishes';
import { BAD_FINE, CHAIN_TIP, HUNGRY_FINE, LIST_FROM, MAX_PORTIONS, PAN_EVERY, PAN_PORTIONS, PATIENCE, PRICE_PER_DISH, TABLE_LIFE, TIP_PER_HEART } from './engine';

interface Props {
  /** Dish whose story is open from the start. */
  open: DishId | null;
  hints: boolean;
  onHints: (on: boolean) => void;
  glow: boolean;
  onGlow: (on: boolean) => void;
  /** Shows the picture of this level again. */
  onPicture: () => void;
  onClose: () => void;
}

export function MenuPanel({ open, hints, onHints, glow, onGlow, onPicture, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="tp-veil" role="dialog" aria-modal="true" aria-label={tx("菜单和规则", 'Menu and rules')} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="tp-menu">
        <header>
          <h2>{tx('菜单', 'Menu')}</h2>
          <Button variant="ghost" autoFocus onClick={onClose}>{tx('关闭', 'Close')}</Button>
        </header>
        <div className="tp-menu__list">
          {(open ? [open, ...DISH_IDS.filter((d) => d !== open)] : DISH_IDS).map((id) => {
            const dish = DISHES[id];
            return (
              <details key={id} open={id === open}>
                <summary>
                  <DishArt id={id} />
                  <span>
                    <b>{dish.name}</b>
                    <small lang="es">{dish.es}</small>
                  </span>
                  <TasteIcon taste={dish.taste} />
                </summary>
                <p>{dish.note}</p>
                <p>{tx(<>
                  产地：{dish.from}
                  <br />
                  绝配：{partnersOf(id).map((d) => DISHES[d].name).join('、')}
                </>, <>From: {dish.from}
                  <br />
                  Perfect with: {partnersOf(id).map((d) => DISHES[d].name).join(', ')}</>)}</p>
              </details>
            );
          })}
          <details>
            <summary>
              <b>{tx('计分规则', 'Scoring')}</b>
            </summary>
            <ul>
              <li>{tx('共 5 关，拿到一颗星就能去下一关。前两关 6 种菜，第 3 关起 9 种，第 5 关多一锅海鲜饭。', 'There are 5 levels; one star opens the next. The first two have 6 dishes, from level 3 there are 9, and level 5 adds a paella.')}</li>
              <li>{tx('放错了，点一下刚放的菜就收回。', 'Wrong place? Tap a dish you just put down to take it back.')}</li>
              <li>{tx('菜喂饱上下左右的顾客，叉子是要吃几口才饱，吃一口亮一个。', 'A dish feeds the guests above, below, left and right. The forks show how many bites a guest needs; each bite lights one.')}</li>
              <li>{tx('同一道菜，一位顾客只吃一口，再放会显示“吃过”。吃饱就停。先吃爱吃的和绝配的。', 'A guest takes only one bite of the same dish (“Had it” shows when it comes again) and stops when full. Dishes they love and perfect pairs go first.')}</li>
              <li>{tx(<>发什么菜、给几份（1–{MAX_PORTIONS} 份）看场上顾客的口味，酒也一样。来多少顾客、有多饿，也看桌上够不够吃。</>, <>Which dishes you get, and how many portions (1–{MAX_PORTIONS}), depends on the tastes in the room; wines too. How many guests come, and how hungry, depends on the food on the table.</>)}</li>
              <li>{tx('左上角的沙漏是还留几轮，算上这一轮，最后一轮变红。', 'The hourglass at the top left shows how many rounds are left, counting this one. It turns red in the last round.')}</li>
              <li>{tx(<>一盘最多留 {TABLE_LIFE} 轮，到时没吃完也收走。</>, <>A plate stays {TABLE_LIFE} rounds at most, then it is cleared even if food is left.</>)}</li>
              <li>{tx('第 2 关起有酒。红酒配肉，阿尔巴利诺配海鲜，雪莉酒配蔬菜。配对的酒和菜挨着放，顾客能隔着酒吃到菜，也能隔着菜喝到酒。份数不够时，先给爱吃的人。', 'Wines arrive in level 2. Red goes with meat, Albariño with seafood, sherry with vegetables. When a wine stands beside its food, guests can eat across the wine and drink across the food. If there is not enough, those who love it go first.')}</li>
              <li>{tx('第 3 关起，两盘绝配挨着放会多给小费，中间有爱心。双箭头是有人正隔着这一盘吃到。', 'From level 3, a perfect pair side by side earns extra tips, with a heart between them. A double arrow means someone is eating across that plate.')}</li>
              <li>{tx(<>第 4 关有挑食的顾客，头上有打叉的口味。这种菜放在旁边，他们会浪费一把叉子，每次扣 €{BAD_FINE}，走时只付餐费，没有小费，也不算连锁。隔着别的盘子不算，能吃饱也不算，图标会变灰。他们入座时会避开这种菜。</>, <>Level 4 has picky guests, with a crossed-out taste above their head. Next to such a dish they waste a fork, and it costs you €{BAD_FINE} each time. They then pay for their meal only: no tip, no place in the chain. It does not count across another plate, nor if they can still get full; then the icon turns grey. They never sit down next to that dish.</>)}</li>
              <li>{tx(<>第 5 关每 {PAN_EVERY} 轮来一大锅海鲜饭，最多 {PAN_PORTIONS} 份，周围 8 格都能吃到，斜着也算。相邻的顾客同一轮都吃到，会边吃边聊，每人多给 €{TIP_PER_HEART} 小费。讨厌海鲜的顾客在这一圈里也会被扣钱。</>, <>In level 5 a big paella comes every {PAN_EVERY} rounds, with up to {PAN_PORTIONS} portions. It feeds all 8 places around it, diagonals too. Guests side by side who both eat from it in the same round chat and each tip €{TIP_PER_HEART} more. Guests there who dislike seafood cost you as well.</>)}</li>
              <li>{tx(<>第 {LIST_FROM + 1} 轮起，有人想吃好几样，每样只算一次。</>, <>From round {LIST_FROM + 1}, some guests want several tastes. Each counts once.</>)}</li>
              <li>{tx(<>吃饱就付餐费，每道 €{PRICE_PER_DISH}。</>, <>A full guest pays €{PRICE_PER_DISH} per dish.</>)}</li>
              <li>{tx(<>吃到爱吃的加一颗心，每种口味只算一次，之后图标消失。第 3 关起挨着绝配再加一颗，每颗心小费 €{TIP_PER_HEART}。</>, <>A loved taste adds a heart, once per taste, then its icon disappears. From level 3 a perfect pair adds another. Each heart is a €{TIP_PER_HEART} tip.</>)}</li>
              <li>{tx(<>同一轮有几位一起吃饱，后面每位多给 €{CHAIN_TIP} 小费，逐位增加。</>, <>When several guests get full in the same round, each one after the first tips €{CHAIN_TIP} more than the one before.</>)}</li>
              <li>{tx(<>顾客最多等 {PATIENCE} 轮，没吃饱就走，只付吃过的餐费，没有小费，也不算连锁。一口都没吃到的会生气，扣 €{HUNGRY_FINE}。</>, <>Guests wait {PATIENCE} rounds at most, then leave. If not full, they pay for what they ate, with no tip and no place in the chain. Those who got no bite at all are angry: −€{HUNGRY_FINE}.</>)}</li>
            </ul>
          </details>
        </div>
        <footer>
          <Button variant="ghost" onClick={onPicture}>{tx('图示', 'Pictures')}</Button>
          <label>{tx(<>
            <input type="checkbox" checked={hints} onChange={(e) => onHints(e.target.checked)} /> 文字提示
          </>, <><input type="checkbox" checked={hints} onChange={(e) => onHints(e.target.checked)} /> Text tips</>)}</label>
          <label>{tx(<>
            <input type="checkbox" checked={glow} onChange={(e) => onGlow(e.target.checked)} /> 金光提示
          </>, <><input type="checkbox" checked={glow} onChange={(e) => onGlow(e.target.checked)} /> Golden hints</>)}</label>
        </footer>
      </div>
    </div>
  );
}
