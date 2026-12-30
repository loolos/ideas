import { tx } from '../../../shared/i18n';
import type { Guide } from '../guides';
import { LEFTOVER, MANAGERS, WAGE, type ManagerId } from './data';

/* Tutorials of level 3. `body` is 20 to 30 characters, never more than 50; the rest is folded. */
export const teaGuides = (at: { news: boolean; trouble: boolean; /** Who has just joined. */ joined?: ManagerId; road: boolean; /** A road to a new market can be opened. */ port: boolean; urga: boolean; /** Two roads leave a town. */ fork: boolean; short: boolean; cost: boolean; far: boolean; late: boolean }): Guide[] => [
  {
    id: 't-start',
    title: tx('怎么运茶', 'How the road works'),
    inPlace: true,
    when: !at.news,
    body: tx('买茶，把掌柜派到最堵的地方，再开运。茶每季走到下一个地方。', 'Buy tea, post managers where it is stuck, then set off. Each season tea moves to the next point.'),
    more: (
      <>
        <li>{tx('每个地方一季能运走的茶有限。运不完的留在原地，下一季再走。', 'Each point sends on only so much a season. What is left waits for the next one.')}</li>
        <li>{tx('每位掌柜有两样本事，写在名字下面，图标对应地图上的路。每个地方最多一个人。', 'Each manager has two skills, shown under the name; the icons match the roads on the map. One person per point.')}</li>
        <li>{tx(`同一季在一个地方卖得越多，后面的越便宜。每位掌柜每季工钱 ${WAGE} 两。`, `The more you sell in one place in one season, the less each further load brings. Each manager costs ${WAGE} taels a season.`)}</li>
        <li>{tx(`最后没运到的茶，每担只值 ${LEFTOVER} 两。`, `Tea that never arrives is worth only ${LEFTOVER} taels a load at the end.`)}</li>
      </>
    ),
  },
  { id: 't-trouble', title: tx('路上有麻烦', 'Trouble on the road'), when: !at.news && at.trouble, body: tx('标着 ⚠️ 的地方，没人守就丢一半茶。派谁去守都行。', 'Where you see ⚠️, half the tea is lost if nobody is there. Anyone you post keeps it safe.') },
  { id: 't-cost', title: tx('进价会变', 'Prices change'), when: !at.news && at.cost, body: tx('每季进价都不一样。便宜时多买，太贵时不用买满。', 'The buying price changes every season. Buy more when it is cheap; no need to buy all when it is dear.') },
  { id: 't-short', title: tx('这季缺货', 'Nothing to buy'), when: !at.news && at.short, body: tx('有时一个地方没茶可买，只能去另一处进货。前一季会有风声。', 'Now and then one place has no tea, so you must buy at the other. You hear of it a season before.') },
  { id: 't-road', title: tx('可以开新路了', 'A new road'), when: !at.news && at.road, body: tx('地图上多了一条虚线。点它的牌子，花银子就能开路。', 'A dotted line has appeared on the map. Tap its card to open the road for silver.') },
  { id: 't-fuzhou', title: tx('福州也收茶', 'Fuzhou buys tea too'), when: !at.news && at.port, body: tx('洋船在福州收武夷茶，春夏价高。点「闽江」的牌子就能开路。', 'Foreign ships buy Wuyi tea in Fuzhou, and pay well in spring and summer. Tap the Min river card to open the road.') },
  { id: 't-urga', title: tx('库伦要砖茶', 'Urga wants brick tea'), when: !at.news && at.urga, body: tx('砖茶运到库伦，比恰克图卖得贵。点「祁县西口」就能开路。', 'Brick tea sells for more in Urga than in Kyakhta. Tap the West road card to open the way.') },
  { id: 't-split', title: tx('岔路口分货', 'Sharing out at a fork'), when: !at.news && at.fork, body: tx('这里有两条路。点它的牌子，可以定往每边运几担。', 'Two roads leave from here. Tap the card to set how many loads go each way.'), more: <li>{tx('不管它也行：武夷山先往北运，祁县先运去价高的那边。', 'You can also leave it: Wuyi sends north first, and Qixian sends to whoever pays more.')}</li> },
  { id: `t-${at.joined}`, title: tx('来了新掌柜', 'A new manager'), when: !at.news && !!at.joined, body: at.joined && tx(`${MANAGERS[at.joined].name}来帮忙了，有两样本事：${MANAGERS[at.joined].skills.join('、')}。派到一处试试吧。`, `${MANAGERS[at.joined].name} has joined, with two skills: ${MANAGERS[at.joined].skills.join(', ')}. Post them somewhere.`) },
  { id: 't-far', title: tx('调得太远了', 'Too far to go'), when: !at.news && at.far, body: tx('调到挨着的地方，当季就能干活。再远，这一季都在赶路。', 'Next door, a manager can work at once. Any farther and the whole season goes on travelling.') },
  { id: 't-late', title: tx('来不及再买茶了', 'Too late to buy'), when: !at.news && at.late, body: tx('现在买的茶到不了恰克图了。把路上的茶都运完、卖掉。', 'Tea bought now can’t reach Kyakhta in time. Move and sell what is on the road.') },
];
