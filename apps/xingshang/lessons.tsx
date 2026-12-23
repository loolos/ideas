import { BENCH_LIMIT, statsOf, slots, type Game } from './engine';
import { CARRY_XP_LOADS, CATEGORY_NAME, LEVY, MEMBER_XP, PERSON, POOL_PER_TRIP, SEAT_CARGO, SEAT_COST, TRIBUTE, UPGRADE_XP } from './data';
import type { Guide } from './guides';
import { PortraitArt } from './Portrait';

/*
 * Tutorials of level 1. `body` is all most players read: 20 to 30 characters, never more than 50.
 * Anything longer goes into `more`, folded.
 */

const DRAFT: Guide = {
  id: 'draft',
  title: '挑伙伴',
  body: '每个人能挡的灾不同，挡一次用掉一格技能。看看这趟多见什么灾，挑对得上的人。',
  more: (
    <>
        <li>
          <b>能挡</b>：路上的坏事分几类，比如盗匪、官府、天气、疾病。卡上写着能挡哪类，遇到时就自动挡住。
        </li>
        <li>
          <b>技能格</b>：每挡一次用掉一格，用完就挡不了。到撒马尔罕补回一格，回长安补满。
        </li>
        <li>
          <b>本事</b>：有的人不挡灾，但能让你多装货，赚得更多。
        </li>
        <li>
          <b>先看时局</b>：最上面写着这一趟哪类坏事多。三个人挡不全，优先挑对得上的。
        </li>
      </>
  ),
};
export const DRAFT_GUIDES: Guide[] = [DRAFT];

/** Whom the master picked, and what each is good for. */
const teamGuide = (game: Game): Guide => ({
  id: 'practice-team',
  title: '师傅挑的三个人',
  body: (
    <>
      <span className="xs-guide-team">
        {game.team.map((p) => {
          const s = statsOf(game, p);
          return (
            <span key={p} className="xs-brief__p">
              <span className="xs-face" style={{ width: 36, height: 36, background: PERSON[p].color }} aria-hidden>
                <PortraitArt who={p} />
              </span>
              <span>
                {PERSON[p].name}：
                <b className="xs-ok">{s.blocks.length ? `挡${s.blocks.map((b) => CATEGORY_NAME[b]).join('、')} ${slots(game, p)} 次${PERSON[p].perk ? `，${PERSON[p].perk}` : ''}` : `多装 ${s.cargo} 驮货`}</b>
              </span>
            </span>
          );
        })}
      </span>
      路上碰到，他们会自动挡。
    </>
  ),
});

/** Goods can settle trouble too, and what the label 可抵… means. Pops up on the card where goods first save the day, or else where the label is first seen. */
const goodsUse = (kind: string, when: boolean, again = false): Guide => ({
  id: 'goods-use',
  title: '货物也能挡灾',
  when,
  again,
  body: `没人能挡时，有些货也能挡掉灾祸，不过要用掉 1 驮。能挡哪种，看货上的「可抵${kind}」。`,
});

export const loadGuides = (game: Game, at: { team: boolean; use?: string; lux: boolean; fresh: boolean; tribute: boolean }): Guide[] => [
  { ...teamGuide(game), when: at.team },
  {
    id: 'load-tap',
    title: '怎么装货',
    inPlace: true,
    body: '点「货源」装上驼队，再点一下拿下来。到对面全部卖掉，记得留点粮水钱。',
    more: (
      <>
        <li>
          <b>两头做买卖</b>：在这里买，走几段路，到对面全部卖掉。每样货都写着买价和对面大约的卖价。
        </li>
        <li>
          <b>装卸</b>：点「货源」，装一驮；装好的都在上面的驼队里，点一下就拿下来。空格是还剩的驮位。路上可能丢货，别只押一样贵的。
        </li>
        <li>
          <b>留点银钱</b>：每段路都要花粮水钱，碰上官府还可能罚款。
        </li>
        <li>
          <b>用途</b>：有的货路上能救急，比如没人挡官府时，用它打点。
        </li>
        <li>
          <b>介绍</b>：点货下面的「介绍」可以展开，看它是什么、当时为什么走俏。
        </li>
      </>
    ),
  },
  goodsUse(at.use ?? '', !!at.use),
  { id: 'load-lux', title: '名贵货上市了', when: at.lux, body: '名贵货赚得多，但带得越多，越容易招来盗匪和官府。混在普通货里少带些。' },
  { id: 'load-new', title: '又有新货上市', when: at.fresh, body: '新货各有脾气：瓷器易碎，马不占驮位但怕天气。先点「介绍」看看。' },
  {
    id: 'load-tribute',
    title: '押送贡品',
    when: at.tribute,
    body: `贡品占 ${TRIBUTE.loads} 驮位，不能卖。全数送到长安赏 ${TRIBUTE.reward}，一驮没到罚 ${TRIBUTE.penalty}。`,
  },
];

/** `use`: the kind of trouble that goods have just settled. `practice`: tell it again in every new apprenticeship. */
export const travelGuides = (at: { card: boolean; offer: boolean; recruit: boolean; use?: string; practice: boolean }): Guide[] => [
  goodsUse(at.use ?? '', !!at.use, at.practice),
  {
    id: 'travel',
    title: '在路上',
    when: at.card,
    body: '有人能挡，坏事就自动挡住，用掉一格技能。挡不住会丢货、罚钱，或有人受伤。',
    more: (
      <>
        <li>
          <b>事件牌</b>：每段路会翻出几张，有好有坏。队里有人能挡，又还有技能格，坏事就挡住了，不用你操作。
        </li>
        <li>
          <b>受伤</b>：没挡住可能丢货、罚钱，也可能有人受伤。受伤的人少一格技能格，再伤一次就病倒离队。
        </li>
        <li>
          <b>队伍</b>：下面能看到每个人还剩几格，有没有受伤。
        </li>
        <li>
          <b>自动前进</b>：打开后，牌会自己往下翻。错过的可以点「日志」回看。
        </li>
      </>
    ),
  },
  { id: 'travel-offer', title: '有人想换货', when: at.offer, body: '比一比两边的货各值多少，划算就换。不换也没有损失。' },
  { id: 'travel-recruit', title: '有人想入伙', when: at.recruit, body: '两人里选一个。他马上跟着走，以后也能挑他；另一个不会再来。' },
];

export const SALE_GUIDES: Guide[] = [{ id: 'sale', title: '到站卖货', body: '运到的货会自动卖完，每次行情不同。接着在这里进货，往回走。' }];

export const campGuides = (at: { first: boolean; upgrade: boolean; peril: boolean; seat: boolean; levy: boolean }): Guide[] => [
  { ...DRAFT, when: at.first },
  {
    id: 'camp-up',
    title: '可以升级了',
    when: at.upgrade,
    body: '路上攒的阅历能给伙伴升级。点开标着「可升级」的人，两个选项里挑一个。',
    more: (
      <>
        <li>
        <b>公共阅历</b>：每走完一个来回 +{POOL_PER_TRIP}，谁都能用。
      </li>
        <li>
        <b>本人阅历</b>：同行的人每趟 +{MEMBER_XP}；路上挡住一次坏事，挡的人再 +1；驼夫、工匠这类不挡灾的人，每个单程平安运到 {CARRY_XP_LOADS} 驮货 +1。升满 5 级的人，再得的阅历都归公共。
      </li>
        <li>
        <b>升级</b>：升 2 级要 {UPGRADE_XP[0]} 阅历，升 3 级要 {UPGRADE_XP[1]}，升 4 级要 {UPGRADE_XP[2]}，升 5 级要 {UPGRADE_XP[3]}。先花本人的，不够再从公共阅历里补。
      </li>
        <li>
        <b>二选一</b>：点开人物卡下面的「生平与特质」，里面有下一级的两个选项，比如多挡一种灾或者技能格 +1。点一个就升级，离开长安之前可以「重置这次的升级」重新分配。
      </li>
      </>
    ),
  },
  { id: 'camp', title: '重新挑人', when: !at.first, body: `每趟都能换人，养病和家里有事的去不了。连着 ${BENCH_LIMIT} 趟没带的人会离开。` },
  { id: 'camp-peril', title: '有一段险路', when: at.peril, body: '下一趟的「险段」会多来一张盗匪牌。最好带上能挡盗匪的人。' },
  { id: 'camp-seat', title: '可以添骆驼了', when: at.seat, body: `花 ${SEAT_COST} 银钱添一峰骆驼，以后多带 1 人、多装 ${SEAT_CARGO} 驮。买完要留够进货的钱。` },
  { id: 'camp-levy', title: '官军来征调', when: at.levy, body: `出发前选一样：去程让出 ${LEVY.slots} 驮位，或者派一人随军，这趟少带一人。` },
];
