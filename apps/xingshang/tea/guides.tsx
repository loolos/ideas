import { tx } from '../../../shared/i18n';
import type { Guide } from '../guides';
import { LEFTOVER, PRICE_DROP, WAGE } from './data';

/* Tutorials of level 3. `body` is 20 to 30 characters, never more than 50; the rest is folded. */
export const teaGuides = (at: { news: boolean; trouble: boolean; duan: boolean; far: boolean; late: boolean }): Guide[] => [
  {
    id: 't-start',
    title: tx('怎么运茶', 'How the road works'),
    inPlace: true,
    when: !at.news,
    body: tx('买茶，把掌柜派到最堵的路段，再开运。五段路同时运，每季走一段。', 'Buy tea, post managers at the worst jam, then set off. All five stretches move at once, one stretch a season.'),
    more: (
      <>
        <li>{tx('每段每季能运的茶有限。运不完的留在原地，下一季再走。', 'Each stretch carries only so much a season. What is left waits for the next one.')}</li>
        <li>{tx('掌柜在拿手的路段加得最多。每段最多一个人。', 'Managers add most where they are skilled. One person per stretch.')}</li>
        <li>{tx(`同一季卖得越多，后面每担便宜 ${PRICE_DROP * 100}%。每位掌柜每季工钱 ${WAGE} 两。`, `Each further load sold in one season brings ${PRICE_DROP * 100}% less. Each manager costs ${WAGE} taels a season.`)}</li>
        <li>{tx(`最后没运到的茶，每担只值 ${LEFTOVER} 两。`, `Tea that never arrives is worth only ${LEFTOVER} taels a load at the end.`)}</li>
      </>
    ),
  },
  { id: 't-trouble', title: tx('路上有麻烦', 'Trouble on the road'), when: !at.news && at.trouble, body: tx('标着麻烦的路段，没人守就丢一半茶。派谁去守都行。', 'Where trouble is marked, half the tea is lost if nobody is there. Anyone you post keeps it safe.') },
  { id: 't-duan', title: tx('来了新掌柜', 'A new manager'), when: !at.news && at.duan, body: tx('段明远来帮忙了。他去哪段都能多运 2 担，把他派上路吧。', 'Duan Mingyuan has joined. He adds 2 loads on any stretch. Give him a post.') },
  { id: 't-far', title: tx('调得太远了', 'Too far to go'), when: !at.news && at.far, body: tx('调到隔壁一段，当季就能干活。再远，这一季都在赶路。', 'Next door, a manager can work at once. Any farther and the whole season goes on travelling.') },
  { id: 't-late', title: tx('来不及再买茶了', 'Too late to buy'), when: !at.news && at.late, body: tx('现在买的茶到不了恰克图了。把路上的茶都运完、卖掉。', 'Tea bought now can’t reach Kyakhta in time. Move and sell what is on the road.') },
];
