import { tx } from '../../../shared/i18n';
import type { Guide } from '../guides';
import { CALM_EASE, DEEP_LOAD, GAP_NAME, GAP_STEP, HARD, LOAN, LOAN_BACK, LOANS, MAX_POSTED, REFIT_ROOM, REPAIR_COST, POST_TIMES, SKILL_AT, SURGE } from './data';

/*
 * Tutorials of level 2. `body` is all most players read: 20 to 30 characters, never more than 50.
 * Anything longer goes into `more`, folded.
 */

/** Tutorials of the port page. */
export const portGuides = (at: { yard: boolean; hurt: boolean; risky: boolean; canLoad: boolean; skilled: boolean; broke: boolean }): Guide[] => [
  {
    id: 'v-port-tap',
    title: tx('怎么买卖', 'How to trade'),
    inPlace: true,
    when: at.canLoad,
    body: tx('点「货源」买货装船，点船上或「卖货」里的货就卖掉。同一种越卖越便宜，可以留着。', 'Tap goods for sale to load; tap goods aboard or under “Sell” to sell. The more you sell, the lower the price.'),
    more: (
      <>
        <li>{tx(<>
          <b>买什么</b>：每个港口只卖自己的几样货。「最高」写的是下一站里出价最高的港口，展开能看所有港口。
        </>, <><b>What to buy</b>: each port sells only its own goods. “Best” names the port that pays most next; open it to see all ports.</>)}</li>
        <li>{tx(<>
          <b>卖多少</b>：同一种货每多卖一份，这里的价钱就低一截。不用全卖，可以留着带去下一站。
        </>, <><b>How much to sell</b>: each one you sell lowers that good’s price here. You needn’t sell all; keep some for the next port.</>)}</li>
        <li>{tx(<>
          <b>装卸</b>：点「货源」，买一份装船。点船上的货，或者点「卖货」里的那一格，就卖掉一份；刚买的点一下就退回去。空格是还剩的货舱。
        </>, <><b>Loading</b>: tap goods for sale to buy and load one. Tap goods on the ship or in the “Sell” list to sell one; something just bought goes back instead. Empty boxes are free space.</>)}</li>
        <li>{tx(<>
          <b>还能改</b>：出航前随时可以回来调整买卖。
        </>, <><b>Change your mind</b>: until you set sail you can come back and adjust.</>)}</li>
        <li>{tx(<>
          <b>介绍</b>：点港名或货下面的「介绍」可以展开，看当时的故事。
        </>, <><b>About</b>: tap a port’s name or “About” under a good to read its story.</>)}</li>
      </>
    ),
  },
  { id: 'v-loan', title: tx('没本钱了', 'Out of money'), when: at.broke, body: tx(`可以向行会借 ${LOAN}，结局时还 ${LOAN_BACK}。最多借 ${LOANS} 次。`, `You can borrow ${LOAN} from the guild and pay back ${LOAN_BACK} at the end. At most ${LOANS} times.`) },
  { id: 'v-hurt', title: tx('船坏了，或有人病了', 'Ship damaged or crew sick'), when: at.hurt, body: tx(`船破损占货舱，修一处 ${REPAIR_COST}。伤病的人下趟不能上岗，能力各 −1。去坎迪亚全能治好。`, `Damage takes up hold space; ${REPAIR_COST} repairs one. The sick can’t take posts next trip, abilities −1. Candia heals all.`) },
  { id: 'v-skill', title: tx('有人熟练了', 'Getting better'), when: at.skilled, body: tx(`同一岗位干满 ${SKILL_AT.join('、')} 趟，那项能力各涨 1 点。派岗时点「详情」看进度。`, `After ${SKILL_AT.join(', ')} trips at one post, the ability it uses grows by 1. Tap “More” when assigning posts to see progress.`) },
  { id: 'v-yard', title: tx('船厂可以改装货舱', 'Refit your hold'), when: at.yard, body: tx(`停在威尼斯时能花钱改装，货舱 +${REFIT_ROOM}，以后一直有效。早改早赚回来。`, `In Venice you can pay for a refit: hold +${REFIT_ROOM} for good. The sooner, the more it earns.`) },
  {
    id: 'v-risky',
    title: tx('险货：赚得多，也惹事', 'Risky goods: profit and trouble'),
    when: at.risky,
    body: tx('带着险货，路上会多一件麻烦，没挡住就全丢。派对了人再带，别贪多。', 'Risky goods bring one more trouble on the way; fail and you lose them all. Have the right person, and don’t be greedy.'),
    more: (
      <>
        <li>{tx(<>
          <b>多一件麻烦</b>：船上有险货，路上就多一件写明的风险，去哪里都躲不开。没挡住，这种货全没了。
        </>, <><b>One more trouble</b>: with risky goods aboard, a named risk is added wherever you go. If it isn’t blocked, all of those goods are lost.</>)}</li>
        <li>{tx(<>
          <b>带几份</b>：带得越多，那件风险越难挡。没有合适的人上岗，就少带一两份。
        </>, <><b>How many</b>: the more you carry, the harder that risk. Without the right person on duty, take one or two fewer.</>)}</li>
        <li>{tx(<>
          <b>也有用处</b>：每种险货会让另一种风险容易些。去海盗多的地方，不妨带上盔甲刀剑。
        </>, <><b>Useful too</b>: each risky good makes another risk easier. Going where pirates are? Take arms and armour.</>)}</li>
        <li>{tx(<>
          <b>卖掉就没事</b>：带到下一站卖光，后面的路就不受影响。
        </>, <><b>Sold and done</b>: sell them all at the next stop and the trip after is clear.</>)}</li>
      </>
    ),
  },
];

/** Tutorials of the page that picks the next port. */
export const chooseGuides = (at: { rest: boolean; news: boolean; rough: boolean; surge: boolean; tunis: boolean }): Guide[] => [
  {
    id: 'v-choose',
    title: tx('选下一站', 'Choose next port'),
    body: tx('「整船约卖」是这船货到那里大概值多少。再看看路上多见什么风险。', '“Cargo sells for about” is what your load is worth there. Then check which risks are common on the way.'),
    more: (
      <>
        <li>{tx(<>
          <b>整船约卖</b>：舱里的货运到那里大约能卖多少。多卖会跌价，路上也可能丢货，实际会少一些。展开能看每种货的价钱。
        </>, <><b>Cargo sells for about</b>: what the hold would bring there. Prices fall as you sell and goods may be lost, so expect a bit less. Open it to see each price.</>)}</li>
        <li>{tx(<>
          <b>多见</b>：这条航线上常碰到的风险。路越远，风险越多，但那里卖的货不一样。
        </>, <><b>Common</b>: risks often met on this route. Longer routes have more, but sell different goods.</>)}</li>
        <li>{tx(<>
          <b>还能反悔</b>：选好以后会看到详细预报，不合适可以退回来换一个。
        </>, <><b>Change your mind</b>: after choosing you see a detailed forecast, and can go back and pick another.</>)}</li>
      </>
    ),
  },
  {
    id: 'v-news',
    title: tx('各城有了近况', 'News from the cities'),
    when: at.news,
    body: tx('各城会涨价、加税，或卖珍稀货。绿字有利，红字不利，一两趟就过去。', 'Cities may pay more, add a tax or sell rare goods. Green is good, red is bad; it passes in a trip or two.'),
  },
  {
    id: 'v-surge',
    title: tx('最后五趟，风浪更大', 'The last five trips'),
    when: at.surge,
    body: tx(`标「${SURGE.name}」的港口，路上每种风险都更难，卖价也更高。每趟会换。`, `On the way to ports marked “${SURGE.name}”, every risk is harder, and they pay more. They change each trip.`),
    more: (
      <>
        <li>{tx(<>
          <b>多赚多少</b>：那里所有卖价再加 {Math.round(SURGE.pay * 100)}%，和险路的加价可以叠加。
        </>, <><b>How much more</b>: all sale prices there rise by another {Math.round(SURGE.pay * 100)}%, on top of what a hard route pays.</>)}</li>
        <li>{tx(<>
          <b>总有退路</b>：每趟至少留一个目的地，不「{SURGE.name}」，最难的风险也只到「{HARD[1].name}」。
        </>, <><b>Always a way out</b>: every trip one port is not “{SURGE.name}” and has nothing worse than “{HARD[1].name}”.</>)}</li>
      </>
    ),
  },
  {
    id: 'v-rough-2',
    title: tx('险路更难，也更赚', 'Harder routes pay more'),
    when: at.rough,
    body: tx(`有的航线更险，标着「${HARD[1].name}」「${HARD[2].name}」或「${HARD[3].name}」。越难挡，那里卖价越高。`, `Some routes are marked “${HARD[1].name}”, “${HARD[2].name}” or “${HARD[3].name}”. The harder it is, the more they pay there.`),
    more: (
      <>
        <li>{tx(<>
          <b>险路</b>：时局会让一两条航线变险，最难的那种风险一定会碰到。最难只到「{HARD[1].name}」的，那里卖价 +{Math.round(HARD[1].pay * 100)}%；有「{HARD[2].name}」的，+{Math.round(HARD[2].pay * 100)}%；有「{HARD[3].name}」的，+{Math.round(HARD[3].pay * 100)}%。「{HARD[3].name}」只在最后五趟出现，对应岗位一定要派最合适的人。
        </>, <><b>Hard routes</b>: events make one or two routes more dangerous, and you will certainly meet the hardest risk. If the worst is “{HARD[1].name}”, sale prices there are +{Math.round(HARD[1].pay * 100)}%; with “{HARD[2].name}”, +{Math.round(HARD[2].pay * 100)}%; with “{HARD[3].name}”, +{Math.round(HARD[3].pay * 100)}%. “{HARD[3].name}” comes only on the last five trips: put your best person at that post.</>)}</li>
        <li>{tx(<>
          <b>小变化</b>：每条航线每趟都会随机变一点，某种风险「{HARD[1].name}」或「{HARD[-1].name}」。休整一趟，也会换一批。
        </>, <><b>Small changes</b>: each trip one risk on each route becomes “{HARD[1].name}” or “{HARD[-1].name}” at random. Resting a trip changes them too.</>)}</li>
        <li>{tx(<>
          <b>总有退路</b>：每趟至少有一个目的地，最难只到「{HARD[1].name}」。
        </>, <><b>Always a way out</b>: every trip at least one port has nothing worse than “{HARD[1].name}”.</>)}</li>
        <li>{tx(<>
          <b>怎么选</b>：对应岗位有合适的人，走险路更赚。那个人病了或要歇，就走平常的路。
        </>, <><b>How to choose</b>: with the right person for the post, the hard route pays more. If they are sick or resting, take the ordinary one.</>)}</li>
        <li>{tx(<>
          <b>每趟不同</b>：险路跟着时局换，港口页最上面会先写明。
        </>, <><b>Always new</b>: hard routes follow events; the top of the port page tells you in advance.</>)}</li>
      </>
    ),
  },
  { id: 'v-tunis', title: tx('突尼斯开放了', 'Tunis is open'), when: at.tunis, body: tx('多了一个能去的港口，有别处买不到的货。', 'One more port to visit, with goods found nowhere else.') },
  { id: 'v-rest', title: tx('可以休整一趟', 'You can rest a trip'), when: at.rest, body: tx('有人伤病时，可以留在港里歇一趟，人都养好再走。', 'If someone is sick or hurt, stay in port for a trip and leave when everyone is well.') },
];

/** Tutorial at the first card of a voyage. */
export const SEA_GUIDE: Guide = {
  id: 'v-sea',
  title: tx('在海上', 'At sea'),
  body: tx('事情会一件件发生。稳过的一定挡住，别的这时才见分晓。', 'Events come one by one. “Safe” ones are always blocked; the others are decided now.'),
  more: (
    <>
      <li>{tx(<>
        <b>逐张翻开</b>：预报里的事会一件件发生。稳过的一定挡得住，过不了的一定挡不住，中间三档看运气。
      </>, <><b>One by one</b>: the events in the forecast happen in turn. Safe ones are always blocked, “Will fail” never, and the three in between depend on luck.</>)}</li>
      <li>{tx(<>
        <b>没挡住</b>：差得越多，损失越重。不同的风险后果不同，可能丢货、罚钱、船破损，或者有人病倒。
      </>, <><b>Not blocked</b>: the further short, the worse. Each risk costs something different: cargo, a fine, damage, or someone falling sick.</>)}</li>
      <li>{tx(<>
        <b>船上的事</b>：船员之间也会发生故事，和谁在哪个岗位有关。
      </>, <><b>Aboard</b>: things happen between crew members too, depending on who is at which post.</>)}</li>
      <li>{tx(<>
        <b>自动前进</b>：打开后，牌会自己往下翻。错过的可以点「日志」回看。
      </>, <><b>Auto</b>: when on, cards turn by themselves. If you miss one, tap “Log”.</>)}</li>
    </>
  ),
};

/** Tutorial at the first trouble that gets through. */
export const MISS_GUIDE: Guide = {
  id: 'v-miss',
  title: tx('没挡住会怎样', 'When one gets through'),
  body: tx('差得越多，损失越重。每 2 点一档，从轻微到惨重共五档。', 'The further short you fall, the more it costs. Every 2 points is one step, five steps in all.'),
  more: (
    <>
      {GAP_NAME.map((name, i) => (
        <li key={name}>
          <b>{name}</b>{tx('：差 ', ': ')}{i === GAP_NAME.length - 1 ? tx(`${i * GAP_STEP + 1} 点以上`, `${i * GAP_STEP + 1} or more short`) : tx(`${i * GAP_STEP + 1} 到 ${(i + 1) * GAP_STEP} 点`, `${i * GAP_STEP + 1} to ${(i + 1) * GAP_STEP} short`)}
        </li>
      ))}
      <li>{tx('海关罚钱，海盗抢货，暗礁伤船，风暴让人晕船，疫病让人病倒，无风漏水会晚到。', 'Customs fine you, pirates take cargo, reefs damage the ship, storms make people seasick, plague lays them low, calms and leaks make you late.')}</li>
    </>
  ),
};

export const RECRUIT_GUIDE: Guide = {
  id: 'v-recruit',
  title: tx('挑一个新船员', 'Choose a new crew member'),
  body: tx('只能选一个，会一直留在船上。比一比四项能力，看谁更能补上短处。', 'Pick only one, who stays for good. Compare the four abilities and see who fills your gaps.'),
};
export const PORT_EVENT_GUIDE: Guide = {
  id: 'v-port-event',
  title: tx('港口的大事', 'Great events'),
  body: tx('从第六趟起，进港可能赶上当时的大事，价钱和海关会跟着变。', 'From trip 6 you may arrive at a great event of the times. Prices and customs change with it.'),
};
export const PERSONAL_GUIDE: Guide = {
  id: 'v-personal',
  title: tx('船员自己的事', 'Personal events'),
  body: tx('在特定港口或休整时，船员会碰上自己的事，有时能力会涨，有时要你拿主意。', 'In certain ports, or when resting, crew have events of their own. Some raise an ability, some need your decision.'),
};

/** Tutorials for posting. `example` is one worked case. */
export const postsGuides = (at: { trip: number; draft: boolean; calm: boolean; example: string }): Guide[] => [
  {
    id: 'v-posts',
    title: tx('怎么派岗', 'How posts work'),
    inPlace: true,
    body: tx(`先点人，再点岗位。遇到岗位防的风险，在岗的人能力×${POST_TIMES}，再加上全船的能力。`, `Tap a person, then a post. Against that post’s risk they count ×${POST_TIMES}, plus the whole crew’s abilities.`),
    more: (
      <>
        <li>{tx(<>
          <b>先看预报</b>：每个岗位下面写着它要防的事，几件就几行：从好到坏是 ✓ 稳过、○ 较稳、? 看运气、△ 很悬、✕ 过不了。颜色淡的能力，这趟用不上。换人时马上会变。标「{HARD[1].name}」「{HARD[2].name}」「{HARD[3].name}」的风险，这趟比平时难挡。
        </>, <><b>Read the forecast</b>: under each post are the risks it covers, one per line. From best to worst: ✓ safe, ○ likely, ? even odds, △ unlikely, ✕ will fail. Pale abilities aren’t needed this trip. It updates as you swap people. Risks marked “{HARD[1].name}”, “{HARD[2].name}” or “{HARD[3].name}” are harder than usual.</>)}</li>
        <li>{tx(<>
          <b>全船能力相加</b>：不管上不上岗，每个人的能力都加进合计。上岗的人遇到自己岗位防的风险，能力×{POST_TIMES}，比如水手长遇到风暴，体力×{POST_TIMES}。点岗位下面的「介绍」看说明。
        </>, <><b>Abilities add up</b>: everyone counts, on duty or not. The person at a post counts ×{POST_TIMES} against its risk: in a storm the Bosun’s Strength counts ×{POST_TIMES}. Tap “About” under a post for details.</>)}</li>
        <li>{tx(<>
          <b>怎么派</b>：先点下面的一个人，再点船上的岗位。点已经有人的岗位，就把人撤下来。
        </>, <><b>Assigning</b>: tap a person below, then a post on the ship. Tap a filled post to take the person off.</>)}</li>
        <li>
          <b>{tx('试一试', 'Try it')}</b>{tx('：', ': ')}{at.example}
        </li>
      </>
    ),
  },
  { id: 'v-gun', title: tx('多了弩手长', 'New post: Bowmaster'), when: at.trip === 3, body: tx('弩手长靠胆识防海盗。海盗来的时候，让胆识高的人上去。', 'The Bowmaster uses Nerve against pirates. When pirates may come, post someone with high Nerve.') },
  {
    id: 'v-posts-more',
    title: tx('岗位多了，人不够', 'More posts than people'),
    when: at.trip >= 4,
    body: tx(`五个岗位最多派 ${MAX_POSTED} 人，先防最要紧的。连着上岗两趟的人，下一趟要歇。`, `Fill at most ${MAX_POSTED} of five posts, the most urgent first. After two trips on duty in a row, a person rests one.`),
    more: (
      <>
        <li>{tx(<>
          <b>五个岗位，最多派三个人</b>：看预报，决定这趟不防什么。
        </>, <><b>Five posts, three people at most</b>: read the forecast and decide what to leave unguarded.</>)}</li>
        <li>{tx(<>
          <b>有一张没探到</b>：预报里标「？」的那张，出海才知道是什么。岗位下写「? 可能有」的，就可能是它；写「没有」的，这趟肯定没有。
        </>, <><b>One unknown</b>: the one marked “?” shows itself only at sea. It may be a risk whose post says “? maybe”; those that say “No” surely won’t come.</>)}</li>
        <li>{tx(<>
          <b>要轮着来</b>：同一个人连着上岗两趟，下一趟必须歇，只当水手。标「上趟在岗」的人，这趟再上岗，下趟就得歇。
        </>, <><b>Take turns</b>: after two trips on duty in a row a person must rest one as a sailor. Anyone marked “On duty last trip” who serves again now rests next trip.</>)}</li>
      </>
    ),
  },
  {
    id: 'v-calm',
    title: tx('无风漏水，靠空舱', 'Calms and leaks: sail light'),
    when: at.calm,
    body: tx(`无风漏水没有岗位能防。少装点货，船舱每空一格，难度 −${CALM_EASE}。`, `No post guards against calms and leaks. Load less: each empty space in the hold makes them ${CALM_EASE} easier.`),
  },
  {
    id: 'v-draft',
    title: tx('船太沉，进港要小心', 'Too heavy for shallow harbours'),
    when: at.draft,
    body: tx('货太多，进浅水港要多过一关，看两项能力。不够就换人，或少装几份。', 'With a heavy load, shallow harbours add a check of two abilities. Swap people or load less.'),
    more: (
      <>
        <li>{tx(<>
          <b>多一关</b>：货装到 {DEEP_LOAD} 份以上，进浅水港要过吃水这一关，预报里单独有一格。
        </>, <><b>One more check</b>: with {DEEP_LOAD} or more aboard, shallow harbours add a draught check, shown in its own box in the forecast.</>)}</li>
        <li>{tx(<>
          <b>看两项能力</b>：两项全船合计加在一起。对应的两个岗位派上人，各自能力×{POST_TIMES}。
        </>, <><b>Two abilities</b>: the whole crew’s totals in both are added together. People at the two matching posts count ×{POST_TIMES} each.</>)}</li>
        <li>{tx(<>
          <b>不够怎么办</b>：换人上岗，或者回去少装几份，也可以去水深的港口。
        </>, <><b>If it isn’t enough</b>: post other people, go back and load less, or sail to a deep harbour.</>)}</li>
      </>
    ),
  },
];
