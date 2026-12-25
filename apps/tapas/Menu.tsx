import { useEffect } from 'react';
import { Button } from '../../shared/ui';
import { DishArt, TasteIcon } from './art';
import { DISH_IDS, DISHES, partnersOf, type DishId } from './dishes';
import { BAD_FINE, CHAIN_TIP, HUNGRY_FINE, LIST_FROM, MAX_PORTIONS, PATIENCE, PRICE_PER_DISH, TABLE_LIFE, TIP_PER_HEART } from './engine';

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
    <div className="tp-veil" role="dialog" aria-modal="true" aria-label="菜单和规则" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="tp-menu">
        <header>
          <h2>菜单</h2>
          <Button variant="ghost" autoFocus onClick={onClose}>
            关闭
          </Button>
        </header>
        <div className="tp-menu__list">
          {(open ? [open, ...DISH_IDS.filter((d) => d !== open)] : DISH_IDS).map((id) => {
            const dish = DISHES[id];
            return (
              <details key={id} open={id === open}>
                <summary>
                  <DishArt id={id} />
                  <span>
                    <b>{dish.zh}</b>
                    <small lang="es">{dish.es}</small>
                  </span>
                  <TasteIcon taste={dish.taste} />
                </summary>
                <p>{dish.note}</p>
                <p>
                  产地：{dish.from}
                  <br />
                  绝配：{partnersOf(id).map((d) => DISHES[d].zh).join('、')}
                </p>
              </details>
            );
          })}
          <details>
            <summary>
              <b>计分规则</b>
            </summary>
            <ul>
              <li>共 4 关，拿到一颗星就能去下一关。前两关 6 种菜，第 3 关起 9 种。</li>
              <li>放错了，点一下刚放的菜就收回。</li>
              <li>菜喂饱上下左右的顾客，叉子是要吃几口才饱，吃一口亮一个。</li>
              <li>同一道菜，一位顾客只吃一口，吃饱就停。先吃爱吃的和绝配的。</li>
              <li>发什么菜、给几份（1–{MAX_PORTIONS} 份）看场上顾客的口味，酒也一样。来多少顾客、有多饿，也看桌上够不够吃。</li>
              <li>左上角的沙漏是还留几轮，算上这一轮，最后一轮变红。</li>
              <li>一盘最多留 {TABLE_LIFE} 轮，到时没吃完也收走。</li>
              <li>第 2 关起有酒。红酒配肉，阿尔巴利诺配海鲜，雪莉酒配蔬菜。配对的酒和菜挨着放，顾客能隔着酒吃到菜，也能隔着菜喝到酒。份数不够时，先给爱吃的人。</li>
              <li>第 3 关起，两盘绝配挨着放会多给小费，中间有爱心。双箭头是有人正隔着这一盘吃到。</li>
              <li>第 4 关有挑食的顾客，头上有打叉的口味。这种菜放在旁边，他们会浪费一把叉子，每次扣 €{BAD_FINE}。隔着别的盘子不算，能吃饱也不算，图标会变灰。他们入座时会避开这种菜。</li>
              <li>第 {LIST_FROM + 1} 轮起，有人想吃好几样，每样只算一次。</li>
              <li>吃饱就付餐费，每道 €{PRICE_PER_DISH}。</li>
              <li>吃到爱吃的加一颗心，每种口味只算一次，之后图标消失。第 3 关起挨着绝配再加一颗，每颗心小费 €{TIP_PER_HEART}。</li>
              <li>同一轮有几位一起吃饱，后面每位多给 €{CHAIN_TIP} 小费，逐位增加。</li>
              <li>顾客最多等 {PATIENCE} 轮，没吃饱就走，不付钱。一口都没吃到的会生气，扣 €{HUNGRY_FINE}。</li>
            </ul>
          </details>
        </div>
        <footer>
          <Button variant="ghost" onClick={onPicture}>
            图示
          </Button>
          <label>
            <input type="checkbox" checked={hints} onChange={(e) => onHints(e.target.checked)} /> 文字提示
          </label>
          <label>
            <input type="checkbox" checked={glow} onChange={(e) => onGlow(e.target.checked)} /> 金光提示
          </label>
        </footer>
      </div>
    </div>
  );
}
