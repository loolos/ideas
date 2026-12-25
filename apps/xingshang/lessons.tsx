import { tx } from '../../shared/i18n';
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
  title: tx('挑伙伴', 'Pick companions'),
  body: tx('每个人能挡的灾不同，挡一次用掉一格技能。看看这趟多见什么灾，挑对得上的人。', 'Each person blocks different trouble, using one skill slot each time. Match them to what is common this trip.'),
  more: (
    <>
        <li>{tx(<>
          <b>能挡</b>：路上的坏事分几类，比如盗匪、官府、天气、疾病。卡上写着能挡哪类，遇到时就自动挡住。
        </>, <><b>Blocks</b>: trouble comes in kinds: bandits, officials, weather, disease. If someone’s card lists that kind, they block it by themselves.</>)}</li>
        <li>{tx(<>
          <b>技能格</b>：每挡一次用掉一格，用完就挡不了。到撒马尔罕补回一格，回长安补满。
        </>, <><b>Skill slots</b>: each block uses one, and with none left they can’t block. Samarkand gives one back, Chang’an refills all.</>)}</li>
        <li>{tx(<>
          <b>本事</b>：有的人不挡灾，但能让你多装货，赚得更多。
        </>, <><b>Talent</b>: some people block nothing but let you carry more and earn more.</>)}</li>
        <li>{tx(<>
          <b>先看时局</b>：最上面写着这一趟哪类坏事多。三个人挡不全，优先挑对得上的。
        </>, <><b>Read the times first</b>: the top says which trouble is common this trip. Three people can’t cover everything, so match those first.</>)}</li>
      </>
  ),
};
export const DRAFT_GUIDES: Guide[] = [DRAFT];

/** Whom the master picked, and what each is good for. */
const teamGuide = (game: Game): Guide => ({
  id: 'practice-team',
  title: tx('师傅挑的三个人', 'Your master’s three'),
  body: (
    <>{tx(<>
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
    </>, <><span className="xs-guide-team">
        {game.team.map((p) => {
          const s = statsOf(game, p);
          return (
            <span key={p} className="xs-brief__p">
              <span className="xs-face" style={{ width: 36, height: 36, background: PERSON[p].color }} aria-hidden>
                <PortraitArt who={p} />
              </span>
              <span>
                {PERSON[p].name}:{' '}
                <b className="xs-ok">{s.blocks.length ? `blocks ${s.blocks.map((b) => CATEGORY_NAME[b]).join(', ')} ${slots(game, p)}×${PERSON[p].perk ? `, ${PERSON[p].perk}` : ''}` : `${s.cargo} more loads`}</b>
              </span>
            </span>
          );
        })}
      </span>
      On the road they block it by themselves.</>)}</>
  ),
});

/** Goods can settle trouble too, and what the label 可抵… means. Pops up on the card where goods first save the day, or else where the label is first seen. */
const goodsUse = (kind: string, when: boolean, again = false): Guide => ({
  id: 'goods-use',
  title: tx('货物也能挡灾', 'Goods stop trouble too'),
  when,
  again,
  body: tx(`没人能挡时，有些货也能挡掉灾祸，不过要用掉 1 驮。能挡哪种，看货上的「可抵${kind}」。`, `When no one can block, some goods can, at the cost of 1 load. Look for “Stops ${kind}” on the goods.`),
});

export const loadGuides = (game: Game, at: { team: boolean; use?: string; lux: boolean; fresh: boolean; tribute: boolean }): Guide[] => [
  { ...teamGuide(game), when: at.team },
  {
    id: 'load-tap',
    title: tx('怎么装货', 'How to load'),
    inPlace: true,
    body: tx('点「货源」装上驼队，再点一下拿下来。到对面全部卖掉，记得留点粮水钱。', 'Tap goods to load them, tap again to take them off. All is sold at the other end. Keep silver for food.'),
    more: (
      <>
        <li>{tx(<>
          <b>两头做买卖</b>：在这里买，走几段路，到对面全部卖掉。每样货都写着买价和对面大约的卖价。
        </>, <><b>Trade both ways</b>: buy here, travel a few legs, sell everything at the other end. Each item shows its price here and about what it brings there.</>)}</li>
        <li>{tx(<>
          <b>装卸</b>：点「货源」，装一驮；装好的都在上面的驼队里，点一下就拿下来。空格是还剩的驮位。路上可能丢货，别只押一样贵的。
        </>, <><b>Loading</b>: tap goods for sale to load one. What you loaded is on the camels above; tap to take it off. Empty boxes are free slots. Goods can be lost on the way, so don’t bet on one costly kind.</>)}</li>
        <li>{tx(<>
          <b>留点银钱</b>：每段路都要花粮水钱，碰上官府还可能罚款。
        </>, <><b>Keep some silver</b>: every leg costs food and water, and officials may fine you.</>)}</li>
        <li>{tx(<>
          <b>用途</b>：有的货路上能救急，比如没人挡官府时，用它打点。
        </>, <><b>Use</b>: some goods help in need, such as paying off officials when no one blocks them.</>)}</li>
        <li>{tx(<>
          <b>介绍</b>：点货下面的「介绍」可以展开，看它是什么、当时为什么走俏。
        </>, <><b>About</b>: tap “About” under a good to read what it is and why it sold.</>)}</li>
      </>
    ),
  },
  goodsUse(at.use ?? '', !!at.use),
  { id: 'load-lux', title: tx('名贵货上市了', 'Luxury goods are here'), when: at.lux, body: tx('名贵货赚得多，但带得越多，越容易招来盗匪和官府。混在普通货里少带些。', 'Luxury goods earn more, but the more you carry, the more bandits and officials notice. Mix in just a few.') },
  { id: 'load-new', title: tx('又有新货上市', 'More new goods'), when: at.fresh, body: tx('新货各有脾气：瓷器易碎，马不占驮位但怕天气。先点「介绍」看看。', 'Each has its quirks: porcelain breaks, horses need no slot but fear weather. Tap “About” first.') },
  {
    id: 'load-tribute',
    title: tx('押送贡品', 'Carry the tribute'),
    when: at.tribute,
    body: tx(`贡品占 ${TRIBUTE.loads} 驮位，不能卖。全数送到长安赏 ${TRIBUTE.reward}，一驮没到罚 ${TRIBUTE.penalty}。`, `Tribute takes ${TRIBUTE.loads} load slots and can’t be sold. All delivered: ${TRIBUTE.reward}. None delivered: fined ${TRIBUTE.penalty}.`),
  },
];

/** `use`: the kind of trouble that goods have just settled. `practice`: tell it again in every new apprenticeship. */
export const travelGuides = (at: { card: boolean; offer: boolean; recruit: boolean; use?: string; practice: boolean }): Guide[] => [
  goodsUse(at.use ?? '', !!at.use, at.practice),
  {
    id: 'travel',
    title: tx('在路上', 'On the road'),
    when: at.card,
    body: tx('有人能挡，坏事就自动挡住，用掉一格技能。挡不住会丢货、罚钱，或有人受伤。', 'If someone can block a trouble, they do, for one skill slot. If not, you lose goods, silver or health.'),
    more: (
      <>
        <li>{tx(<>
          <b>事件牌</b>：每段路会翻出几张，有好有坏。队里有人能挡，又还有技能格，坏事就挡住了，不用你操作。
        </>, <><b>Event cards</b>: each leg turns a few, good and bad. If someone can block a trouble and has a skill slot left, it is stopped without you doing anything.</>)}</li>
        <li>{tx(<>
          <b>受伤</b>：没挡住可能丢货、罚钱，也可能有人受伤。受伤的人少一格技能格，再伤一次就病倒离队。
        </>, <><b>Injuries</b>: a trouble not blocked may cost goods or silver, or hurt someone. The injured have one skill slot fewer; hurt again, they fall sick and leave the team.</>)}</li>
        <li>{tx(<>
          <b>队伍</b>：下面能看到每个人还剩几格，有没有受伤。
        </>, <><b>Team</b>: below you can see each person’s slots left and who is hurt.</>)}</li>
        <li>{tx(<>
          <b>自动前进</b>：打开后，牌会自己往下翻。错过的可以点「日志」回看。
        </>, <><b>Auto</b>: when on, cards turn by themselves. If you miss one, tap “Log”.</>)}</li>
      </>
    ),
  },
  { id: 'travel-offer', title: tx('有人想换货', 'Someone wants to trade'), when: at.offer, body: tx('比一比两边的货各值多少，划算就换。不换也没有损失。', 'Compare what both sides are worth and trade if it pays. Saying no costs nothing.') },
  { id: 'travel-recruit', title: tx('有人想入伙', 'Someone wants to join'), when: at.recruit, body: tx('两人里选一个。他马上跟着走，以后也能挑他；另一个不会再来。', 'Pick one of the two. They join at once and can be picked later; the other won’t come again.') },
];

export const SALE_GUIDES: Guide[] = [{ id: 'sale', title: tx('到站卖货', 'Selling at the end'), body: tx('运到的货会自动卖完，每次行情不同。接着在这里进货，往回走。', 'Goods that arrive are sold by themselves; prices change each time. Then load up here for the way back.') }];

export const campGuides = (at: { first: boolean; upgrade: boolean; peril: boolean; seat: boolean; levy: boolean }): Guide[] => [
  { ...DRAFT, when: at.first },
  {
    id: 'camp-up',
    title: tx('可以升级了', 'Ready to level up'),
    when: at.upgrade,
    body: tx('路上攒的阅历能给伙伴升级。点开标着「可升级」的人，两个选项里挑一个。', 'XP earned on the road levels up companions. Open anyone marked “can level up” and choose one of two.'),
    more: (
      <>
        <li>{tx(<>
        <b>公共阅历</b>：每走完一个来回 +{POOL_PER_TRIP}，谁都能用。
      </>, <><b>Shared XP</b>: +{POOL_PER_TRIP} after each round trip, for anyone to use.</>)}</li>
        <li>{tx(<>
        <b>本人阅历</b>：同行的人每趟 +{MEMBER_XP}；路上挡住一次坏事，挡的人再 +1；驼夫、工匠这类不挡灾的人，每个单程平安运到 {CARRY_XP_LOADS} 驮货 +1。升满 5 级的人，再得的阅历都归公共。
      </>, <><b>Own XP</b>: companions get +{MEMBER_XP} per trip, and +1 for each trouble they block. People who block nothing, like the camel driver and craftswoman, get +1 for every {CARRY_XP_LOADS} loads delivered per journey. XP earned at level 5 goes to the shared pool.</>)}</li>
        <li>{tx(<>
        <b>升级</b>：升 2 级要 {UPGRADE_XP[0]} 阅历，升 3 级要 {UPGRADE_XP[1]}，升 4 级要 {UPGRADE_XP[2]}，升 5 级要 {UPGRADE_XP[3]}。先花本人的，不够再从公共阅历里补。
      </>, <><b>Level up</b>: level 2 costs {UPGRADE_XP[0]} XP, level 3 {UPGRADE_XP[1]}, level 4 {UPGRADE_XP[2]}, level 5 {UPGRADE_XP[3]}. Own XP is spent first, then shared.</>)}</li>
        <li>{tx(<>
        <b>二选一</b>：点开人物卡下面的「生平与特质」，里面有下一级的两个选项，比如多挡一种灾或者技能格 +1。点一个就升级，离开长安之前可以「重置这次的升级」重新分配。
      </>, <><b>One of two</b>: open “Life and traits” under a card to see the next level’s options, such as blocking one more kind or skill slots +1. Tap one to level up. Until you leave Chang’an you can “Undo this camp’s level-ups”.</>)}</li>
      </>
    ),
  },
  { id: 'camp', title: tx('重新挑人', 'Pick again'), when: !at.first, body: tx(`每趟都能换人，养病和家里有事的去不了。连着 ${BENCH_LIMIT} 趟没带的人会离开。`, `You can swap people every trip; the sick and those needed at home can’t come. Left out ${BENCH_LIMIT} trips running, they may leave.`) },
  { id: 'camp-peril', title: tx('有一段险路', 'A dangerous stretch'), when: at.peril, body: tx('下一趟的「险段」会多来一张盗匪牌。最好带上能挡盗匪的人。', 'The next trip’s “dangerous stretch” adds an extra bandit card. Best bring someone who blocks bandits.') },
  { id: 'camp-seat', title: tx('可以添骆驼了', 'You can buy a camel'), when: at.seat, body: tx(`花 ${SEAT_COST} 银钱添一峰骆驼，以后多带 1 人、多装 ${SEAT_CARGO} 驮。买完要留够进货的钱。`, `${SEAT_COST} silver buys a camel: 1 more person and ${SEAT_CARGO} more loads from now on. Keep enough to buy goods.`) },
  { id: 'camp-levy', title: tx('官军来征调', 'The army calls you up'), when: at.levy, body: tx(`出发前选一样：去程让出 ${LEVY.slots} 驮位，或者派一人随军，这趟少带一人。`, `Choose before leaving: give up ${LEVY.slots} load slots on the way out, or send one person with the army this trip.`) },
];
