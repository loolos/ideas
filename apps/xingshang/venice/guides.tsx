import type { Guide } from '../guides';
import { REFIT_ROOM, REPAIR_COST, ROUGH_PAY } from './data';

/** Tutorials of the port page. */
export const portGuides = (yard: boolean, hurt: boolean, risky: boolean, canLoad: boolean): Guide[] => [
  {
    id: 'v-port-tap',
    title: '怎么买卖',
    inPlace: true,
    when: canLoad,
    body: (
      <>
        <li>
          <b>买什么</b>：每个港口只卖自己的几样货。「运到」写的是下一趟出价最高的港口，展开能看所有港口。
        </li>
        <li>
          <b>卖多少</b>：同一种货每多卖一份，这里的价钱就低一截。不用全卖，可以留着带去下一站。
        </li>
        <li>
          <b>装卸</b>：点「货源」，买一份装船。船上的货都在上面，点一下就卖掉；刚买的点一下就退回去。空格是还剩的货舱。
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
  {
    id: 'v-hurt',
    title: '船坏了，或者有人病了',
    when: hurt,
    body: (
      <>
        <li>
          <b>船破损</b>：每处占掉 1 份货舱。在港口修一处花 {REPAIR_COST}。
        </li>
        <li>
          <b>晕船、生病、受伤</b>：这个人下一趟能力减半，再下一趟就好了。
        </li>
        <li>
          <b>去坎迪亚</b>：靠岸时免费修好船，伤病也全好。
        </li>
      </>
    ),
  },
  {
    id: 'v-yard',
    title: '船厂可以改装货舱',
    when: yard,
    body: (
      <>
        <li>
          <b>在哪改</b>：只有停在威尼斯时能改，就在买货下面的「船厂」。
        </li>
        <li>
          <b>改了有什么用</b>：货舱 +{REFIT_ROOM}，普通货一次还能多买 1 份，以后一直有效。
        </li>
        <li>
          <b>什么时候改</b>：越早改，后面赚回来的越多。但花掉的钱这趟就不能进货了。
        </li>
      </>
    ),
  },
  {
    id: 'v-risky',
    title: '险货：赚得多，也惹事',
    when: risky,
    body: (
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
export const chooseGuides = (news: boolean, rough: boolean): Guide[] => [
  {
    id: 'v-choose',
    title: '选下一站',
    body: (
      <>
        <li>
          <b>整船约卖</b>：舱里的货运到那里大约能卖多少。多卖会跌价，路上也可能丢货，实际会少一些。展开能看每种货的价钱。
        </li>
        <li>
          <b>多见</b>：这条航线上常碰到的风险。路越远，事件越多。
        </li>
        <li>
          <b>还能反悔</b>：选好以后会看到详细预报，不合适可以退回来换一个。
        </li>
      </>
    ),
  },
  {
    id: 'v-news',
    title: '各城的近况',
    when: news,
    body: (
      <>
        <li>
          <b>近况</b>：从这趟起，各城可能有事发生，比如某样货涨价、关税加重、路上更险。绿字对你有利，红字不利。
        </li>
        <li>
          <b>珍稀货</b>：有的近况会带来平时买不到的货，要到那座城才能买。
        </li>
        <li>
          <b>不会等你</b>：近况一两趟就过去了。
        </li>
      </>
    ),
  },
  {
    id: 'v-rough',
    title: '险路和平常的路',
    when: rough,
    body: (
      <>
        <li>
          <b>险路</b>：时局会让一两条航线变险，写着「困难」的那种风险更难挡，而且一定会碰到。敢去的船少，到那里所有卖价 +{ROUGH_PAY * 100}%。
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
];

/** Tutorial at the first card of a voyage. */
export const SEA_GUIDE: Guide = {
  id: 'v-sea',
  title: '在海上',
  body: (
    <>
      <li>
        <b>逐张翻开</b>：预报里的事会一件件发生。稳过的一定挡得住，看运气的这时才见分晓。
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
