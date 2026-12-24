import type { Guide } from '../guides';
import { DEEP_LOAD, HARD, LOAN, LOAN_BACK, LOANS, MAX_POSTED, REFIT_ROOM, REPAIR_COST, POST_TIMES } from './data';

/*
 * Tutorials of level 2. `body` is all most players read: 20 to 30 characters, never more than 50.
 * Anything longer goes into `more`, folded.
 */

/** Tutorials of the port page. */
export const portGuides = (at: { yard: boolean; hurt: boolean; risky: boolean; canLoad: boolean; skilled: boolean; broke: boolean }): Guide[] => [
  {
    id: 'v-port-tap',
    title: '怎么买卖',
    inPlace: true,
    when: at.canLoad,
    body: '点「货源」买货装船，点船上或「卖货」里的货就卖掉。同一种越卖越便宜，可以留着。',
    more: (
      <>
        <li>
          <b>买什么</b>：每个港口只卖自己的几样货。「最高」写的是下一站里出价最高的港口，展开能看所有港口。
        </li>
        <li>
          <b>卖多少</b>：同一种货每多卖一份，这里的价钱就低一截。不用全卖，可以留着带去下一站。
        </li>
        <li>
          <b>装卸</b>：点「货源」，买一份装船。点船上的货，或者点「卖货」里的那一格，就卖掉一份；刚买的点一下就退回去。空格是还剩的货舱。
        </li>
        <li>
          <b>还能改</b>：出航前随时可以回来调整买卖。
        </li>
        <li>
          <b>介绍</b>：点港名或货下面的「介绍」可以展开，看当时的故事。
        </li>
      </>
    ),
  },
  { id: 'v-loan', title: '没本钱了', when: at.broke, body: `可以向行会借 ${LOAN}，结局时还 ${LOAN_BACK}。最多借 ${LOANS} 次。` },
  { id: 'v-hurt', title: '船坏了，或有人病了', when: at.hurt, body: `船破损占货舱，修一处 ${REPAIR_COST}。伤病的人下趟不能上岗，能力各 −1。去坎迪亚全能治好。` },
  { id: 'v-skill', title: '有人熟练了', when: at.skilled, body: '同一岗位干满 2 趟，这个人在这里更拿手。派岗时点「详情」看进度。' },
  { id: 'v-yard', title: '船厂可以改装货舱', when: at.yard, body: `停在威尼斯时能花钱改装，货舱 +${REFIT_ROOM}，以后一直有效。早改早赚回来。` },
  {
    id: 'v-risky',
    title: '险货：赚得多，也惹事',
    when: at.risky,
    body: '带着险货，路上会多一件麻烦，没挡住就全丢。派对了人再带，别贪多。',
    more: (
      <>
        <li>
          <b>多一件麻烦</b>：船上有险货，路上就多一件写明的风险，去哪里都躲不开。没挡住，这种货全没了。
        </li>
        <li>
          <b>带几份</b>：带得越多，那件风险越难挡。没有合适的人上岗，就少带一两份。
        </li>
        <li>
          <b>也有用处</b>：每种险货会让另一种风险容易些。去海盗多的地方，不妨带上盔甲刀剑。
        </li>
        <li>
          <b>卖掉就没事</b>：带到下一站卖光，后面的路就不受影响。
        </li>
      </>
    ),
  },
];

/** Tutorials of the page that picks the next port. */
export const chooseGuides = (at: { rest: boolean; news: boolean; rough: boolean; tunis: boolean }): Guide[] => [
  {
    id: 'v-choose',
    title: '选下一站',
    body: '「整船约卖」是这船货到那里大概值多少。再看看路上多见什么风险。',
    more: (
      <>
        <li>
          <b>整船约卖</b>：舱里的货运到那里大约能卖多少。多卖会跌价，路上也可能丢货，实际会少一些。展开能看每种货的价钱。
        </li>
        <li>
          <b>多见</b>：这条航线上常碰到的风险。路越远，风险越多，但那里卖的货不一样。
        </li>
        <li>
          <b>还能反悔</b>：选好以后会看到详细预报，不合适可以退回来换一个。
        </li>
      </>
    ),
  },
  {
    id: 'v-news',
    title: '各城有了近况',
    when: at.news,
    body: '各城会涨价、加税，或卖珍稀货。绿字有利，红字不利，一两趟就过去。',
  },
  {
    id: 'v-rough-2',
    title: '险路更难，也更赚',
    when: at.rough,
    body: `有的航线更险，标着「${HARD[1].name}」或「${HARD[2].name}」。越难挡，那里卖价越高。`,
    more: (
      <>
        <li>
          <b>险路</b>：时局会让一两条航线变险，最难的那种风险一定会碰到。最难只到「{HARD[1].name}」的，那里卖价 +{HARD[1].pay * 100}%；有「{HARD[2].name}」的，+{HARD[2].pay * 100}%。
        </li>
        <li>
          <b>小变化</b>：每条航线每趟都会随机变一点，某种风险「{HARD[1].name}」或「{HARD[-1].name}」。休整一趟，也会换一批。
        </li>
        <li>
          <b>总有退路</b>：每趟至少有一个目的地，没有「{HARD[2].name}」的风险。
        </li>
        <li>
          <b>怎么选</b>：对应岗位有合适的人，走险路更赚。那个人病了或要歇，就走平常的路。
        </li>
        <li>
          <b>每趟不同</b>：险路跟着时局换，港口页最上面会先写明。
        </li>
      </>
    ),
  },
  { id: 'v-tunis', title: '突尼斯开放了', when: at.tunis, body: '多了一个能去的港口，有别处买不到的货。' },
  { id: 'v-rest', title: '可以休整一趟', when: at.rest, body: '有人伤病时，可以留在港里歇一趟，人都养好再走。' },
];

/** Tutorial at the first card of a voyage. */
export const SEA_GUIDE: Guide = {
  id: 'v-sea',
  title: '在海上',
  body: '事情会一件件发生。稳过的一定挡住，别的这时才见分晓。',
  more: (
    <>
      <li>
        <b>逐张翻开</b>：预报里的事会一件件发生。稳过的一定挡得住，过不了的一定挡不住，中间三档看运气。
      </li>
      <li>
        <b>没挡住</b>：不同的风险后果不同，可能丢货、罚钱、船破损，或者有人病倒。
      </li>
      <li>
        <b>船上的事</b>：船员之间也会发生故事，和谁在哪个岗位有关。
      </li>
      <li>
        <b>自动前进</b>：打开后，牌会自己往下翻。错过的可以点「日志」回看。
      </li>
    </>
  ),
};

export const RECRUIT_GUIDE: Guide = {
  id: 'v-recruit',
  title: '挑一个新船员',
  body: '只能选一个，会一直留在船上。比一比四项能力，看谁更能补上短处。',
};
export const PERSONAL_GUIDE: Guide = {
  id: 'v-personal',
  title: '船员自己的事',
  body: '在特定港口或休整时，船员会碰上自己的事，有时能力会涨，有时要你拿主意。',
};

/** Tutorials for posting. `example` is one worked case. */
export const postsGuides = (at: { trip: number; draft: boolean; example: string }): Guide[] => [
  {
    id: 'v-posts',
    title: '怎么派岗',
    inPlace: true,
    body: `先点人，再点岗位。遇到岗位防的风险，在岗的人能力×${POST_TIMES}，再加上全船的能力。`,
    more: (
      <>
        <li>
          <b>先看预报</b>：每个岗位下面写着它要防的事，几件就几行：从好到坏是 ✓ 稳过、○ 较稳、? 看运气、△ 很悬、✕ 过不了。颜色淡的能力，这趟用不上。换人时马上会变。标「{HARD[1].name}」「{HARD[2].name}」的风险，这趟比平时难挡。
        </li>
        <li>
          <b>全船能力相加</b>：不管上不上岗，每个人的能力都加进合计。上岗的人遇到自己岗位防的风险，能力×{POST_TIMES}，比如水手长遇到风暴，体力×{POST_TIMES}。点岗位下面的「介绍」看说明。
        </li>
        <li>
          <b>怎么派</b>：先点下面的一个人，再点船上的岗位。点已经有人的岗位，就把人撤下来。
        </li>
        <li>
          <b>试一试</b>：{at.example}
        </li>
      </>
    ),
  },
  { id: 'v-gun', title: '多了弩手长', when: at.trip === 3, body: '弩手长靠胆识防海盗。海盗来的时候，让胆识高的人上去。' },
  {
    id: 'v-posts-more',
    title: '岗位多了，人不够',
    when: at.trip >= 4,
    body: `五个岗位最多派 ${MAX_POSTED} 人，先防最要紧的。连着上岗两趟的人，下一趟要歇。`,
    more: (
      <>
        <li>
          <b>五个岗位，最多派三个人</b>：看预报，决定这趟不防什么。
        </li>
        <li>
          <b>有一张没探到</b>：预报里标「？」的那张，出海才知道是什么。岗位下写「? 可能有」的，就可能是它；写「没有」的，这趟肯定没有。
        </li>
        <li>
          <b>要轮着来</b>：同一个人连着上岗两趟，下一趟必须歇，只当水手。标「上趟在岗」的人，这趟再上岗，下趟就得歇。
        </li>
      </>
    ),
  },
  {
    id: 'v-draft',
    title: '船太沉，进港要小心',
    when: at.draft,
    body: '货太多，进浅水港要多过一关，看两项能力。不够就换人，或少装几份。',
    more: (
      <>
        <li>
          <b>多一关</b>：货装到 {DEEP_LOAD} 份以上，进浅水港要过吃水这一关，预报里单独有一格。
        </li>
        <li>
          <b>看两项能力</b>：两项全船合计加在一起。对应的两个岗位派上人，各自能力×{POST_TIMES}。
        </li>
        <li>
          <b>不够怎么办</b>：换人上岗，或者回去少装几份，也可以去水深的港口。
        </li>
      </>
    ),
  },
];
