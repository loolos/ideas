import type { CrewId, Kind, PortId } from './data';

export interface RiskCard {
  id: string;
  kind: Kind;
  name: string;
  text: string;
  /** 史实 note shown on the card; anything not marked is made up. */
  history: string;
  /** Only on routes touching this port. */
  port?: PortId;
  /** Only when arriving at this port. */
  to?: PortId;
  from?: number;
  until?: number;
}

export const RISKS: RiskCard[] = [
  { id: 'malea', kind: 'nav', name: '绕过马莱亚角', text: '岬角下的水流忽左忽右，船被推向礁石。', history: '史实：古希腊谚语说，绕过马莱亚角的人，就忘了家吧。' },
  { id: 'chart', kind: 'nav', name: '海图对不上', text: '海图上该有岛的地方是空的，大家盯着罗盘，谁也不敢先开口。', history: '史实：当时的航海图画得出海岸，却没有经纬度，船位靠罗盘和估算。' },
  { id: 'pharos', kind: 'nav', name: '没有灯的港口', port: 'A', text: '夜里靠近亚历山大港，暗礁就在水线下面，岸上没有灯。', history: '史实：古代的法罗斯灯塔早在前一个世纪就被地震震塌了。' },
  { id: 'syrtis', kind: 'nav', name: '北非浅滩', port: 'T', text: '水色变浅，铅锤放下去没几下就到了底。', history: '史实：北非海岸的浅滩从古罗马时代起就让水手害怕。' },
  { id: 'bora', kind: 'bos', name: '布拉风', port: 'V', text: '冷风从山口直扑海面，帆还没收好就撕开一道口子。', history: '史实：布拉风是亚得里亚海东岸有名的干冷下坡风。' },
  { id: 'meltemi', kind: 'bos', name: '爱琴海的北风', port: 'K', text: '天是蓝的，风却一阵紧过一阵，浪头打上甲板。', history: '史实：夏天的爱琴海常刮干燥的北风，晴天也能起大浪。' },
  { id: 'night', kind: 'bos', name: '夜里的雷暴', text: '闪电把桅杆照得雪白，货箱在舱里撞来撞去。', history: '史实：冬天的地中海风暴多，商船常常停航。' },
  { id: 'sirocco', kind: 'bos', name: '从沙漠来的热风', text: '南风裹着沙尘，天色发黄，缆绳都勒进了手里。', history: '史实：西洛可风从撒哈拉吹过地中海，常带来沙尘和大浪。' },
  { id: 'catalan', kind: 'gun', name: '加泰罗尼亚私掠船', text: '一条桨帆船从岬角后面钻出来，旗子升得很晚。', history: '史实：十五世纪的东地中海常有加泰罗尼亚私掠船活动。' },
  { id: 'cove', kind: 'gun', name: '小岛后面的快船', text: '两条快船从小岛后面包过来，船上的人已经在甩钩索。', history: '史实：海盗喜欢躲在岛屿之间等商船。' },
  { id: 'gallipoli', kind: 'gun', name: '加里波利的巡船', port: 'K', text: '海峡口的战船逼近，示意你停下，船上的人都带着弓。', history: '史实：加里波利是奥斯曼舰队的基地，守着去君士坦丁堡的海峡。' },
  { id: 'barbary', kind: 'gun', name: '北非海岸的劫船', port: 'T', text: '岸边一排桨船同时下水，直奔你的船尾。', history: '史实：北非和西西里之间的水道很窄，两岸都有人以劫船为生。' },
  { id: 'rudder', kind: 'scr', name: '先把船舵交出来', port: 'A', text: '税吏上船，要先搬走船舵和船帆，等税交清才还。', history: '史实：中世纪旅人的记载里提到，亚历山大港的官员会扣下来船的舵和帆。' },
  { id: 'throat', kind: 'scr', name: '割喉堡的过路钱', port: 'K', from: 5, text: '堡垒上打来一发空炮，小船靠过来收过路钱。', history: '史实：这座堡垒要求过往船只停船受检，不停就开炮。' },
  { id: 'warfleet', kind: 'gun', name: '苏丹的战船', port: 'K', from: 14, until: 18, text: '桨声越来越近，三条战船排成一列，直冲着你的旗子来。', history: '史实：这场战争里，两边的战船都会拦截对方的商船。' },
  { id: 'flag', kind: 'scr', name: '这面旗是谁的', port: 'K', from: 16, until: 18, text: '官员抬头看看旗，又低头看看你，问你是哪里人。', history: '史实：战时冒用别国旗号，被查出来货就保不住。' },
  { id: 'manifest', kind: 'scr', name: '货单对不上', text: '官员把货单和货舱来回对了三遍，说少写了一箱。', history: '史实：威尼斯和各大港口都按货单抽税，漏报的货可以没收。' },
  { id: 'seal', kind: 'scr', name: '缺一枚印章', text: '文书上少了一枚印章，官员摊开手，等你说点什么。', history: '史实：当时港口的文书和规费名目繁多。' },
  { id: 'quarantine', kind: 'doc', name: '停在检疫岛', to: 'V', from: 7, text: '船被拦在潟湖外，医官要看船上有没有发烧的人。', history: '史实：威尼斯把一座小岛改成检疫站，疑似染病的船和人要停四十天。' },
  { id: 'fever', kind: 'doc', name: '船舱里的热病', text: '底舱闷热，先是一个人发抖，接着是第二个。', history: '史实：船上拥挤潮湿，热病是远航最常见的死因之一。' },
  { id: 'water', kind: 'doc', name: '发臭的水桶', text: '水桶打开就是一股怪味，喝过的人开始闹肚子。', history: '史实：木桶里的淡水放久了会发臭，水手常掺酒喝。' },
  { id: 'plague', kind: 'doc', name: '港口传来的瘟疫', from: 8, until: 9, text: '出发前那个港口已经封了城，船上有人腋下起了肿块。', history: '史实：黑死病之后，瘟疫每隔些年就会卷土重来。' },
  { id: 'calm', kind: 'calm', name: '一丝风也没有', text: '海面像镜子，船几天没动，只能放下小艇拖着走。', history: '史实：圆帆船几乎全靠风，无风时不像桨帆船能划桨。' },
  { id: 'worm', kind: 'calm', name: '船底漏水', text: '船蛆蛀空了一块船板，底舱的水没过了脚踝。', history: '史实：船蛆会蛀空木船，水手要定期把船拖上岸，刮底、涂沥青。' },
  { id: 'pump', kind: 'calm', name: '水泵卡住了', text: '水泵被碎麻絮堵死，大家排成一列用桶往外舀水。', history: '史实：木船总会渗水，排水是船上每天的活。' },
];
/** Fixed first card when leaving Constantinople as it falls. */
export const GOLDEN_HORN: RiskCard = {
  id: 'golden', kind: 'gun', name: '冲出金角湾', text: '城破了。你砍断缆绳，跟着几条威尼斯船往港口外的铁链冲去。',
  history: '史实：城破那天，威尼斯船长带人砍开港口的拦海铁链，几条船趁乱逃了出去。',
};
/** Events that come only with a risky good aboard, one for each. */
export const CARGO_RISKS: Record<string, RiskCard> = {
  arms: { id: 'x-arms', kind: 'scr', name: '舱底的铁箱', text: '官员用铁钎往货堆里一捅，碰到了硬东西，回头盯着你。', history: '史实：教皇多次下令，不许基督徒把兵器、铁和造船木料卖给穆斯林，违者会被逐出教会。' },
  alum: { id: 'x-alum', kind: 'nav', name: '船头压得太沉', text: '明矾袋子滑到了前舱，船头往下扎，舵怎么扳都慢半拍，前面就是礁石。', history: '史实：明矾是当时海运里又重又占地方的大宗货，热那亚人还专门用大船来运。' },
  ladanum: { id: 'x-ladanum', kind: 'calm', name: '香脂化了', text: '太阳晒了几天，树脂在舱里化开，黏住了水泵和半堆绳子，大家只能一点点刮。', history: '史实：劳丹脂一热就软，手一捂就能捏成团。' },
  gems: { id: 'x-gems', kind: 'gun', name: '有人走漏了风声', text: '出港没多久，后面就多了一条船。你快它也快，你慢它也慢。', history: '史实：珠宝商常把货缝在衣服里，就是怕被人知道。' },
  horse: { id: 'x-horse', kind: 'doc', name: '底舱的马病了', text: '一匹马先卧下不肯起来，接着照看它的水手也发起烧来。', history: '史实：中世纪用船运马，要用吊带兜住马腹防止摔倒，底舱又闷又脏，路上常有马病死。' },
};
export const RISK = Object.fromEntries([...RISKS, GOLDEN_HORN, ...Object.values(CARGO_RISKS)].map((c) => [c.id, c])) as Record<string, RiskCard>;

export type LuckId = 'wind' | 'friend' | 'short' | 'elmo' | 'letters' | 'drift';
export const LUCK: Record<LuckId, { name: string; text: string; history: string }> = {
  wind: { name: '一路顺风', text: '风从船尾稳稳地推着，比别家的船早到了好几天。', history: '史实：商船常挑季节出海，赶上顺风能省下一半时间。' },
  friend: { name: '遇到同乡', text: '海上遇见另一条威尼斯船，船主是老街坊，托你带些小件货。', history: '史实：威尼斯船在海上互相照应是常事。' },
  short: { name: '那边缺货', text: '迎面来的船说，前面港口的货被抢光了，来得正好。', history: '史实：消息靠船来传，早到几天的商人能卖出好价。' },
  elmo: { name: '桅杆上的蓝火', text: '雷雨过后，桅杆尖上冒出蓝白色的光。水手们跪下来，说圣人在看着这条船。', history: '史实：圣艾尔摩之火是雷雨时的放电现象，水手把它当成吉兆。' },
  letters: { name: '替商馆捎信', text: '商馆的人托你捎一袋信，信送到就有酬劳。', history: '史实：商人的信件大多托顺路的船捎带，常常一式几份，分船寄出。' },
  drift: { name: '漂来的木箱', text: '海面上漂着一只封好的木箱，捞上来还能用。', history: '史实：海上捞到的货，按规矩原主可以来认领。' },
};

/** Pair events at sea; conditions and effects live in the engine. */
export type PairId = 'mates' | 'knots' | 'wrestle' | 'speech' | 'herbs' | 'stars' | 'recipe' | 'contest' | 'africa';
export const PAIRS: Record<PairId, { who: [CrewId, CrewId]; name: string; text: string }> = {
  mates: { who: ['luka', 'manoli'], name: '老搭档', text: '马诺利刚抬手，卢卡已经在收帆了。两个人整晚没说几句话，船走得稳稳的。' },
  knots: { who: ['luka', 'bene'], name: '少爷学打绳结', text: '贝内代托磨了一手水泡，绳结还是松的。卢卡看不下去，坐下来从头教他。' },
  wrestle: { who: ['stefan', 'luka'], name: '掰手腕掰出火气', text: '斯特凡和卢卡闲得发慌，掰手腕掰到桌子都翻了。大家都看着你。' },
  speech: { who: ['stefan', 'bene'], name: '跟海关怎么说话', text: '贝内代托跟在斯特凡身后，看他先问候家人，再讲个笑话，最后才谈税。' },
  herbs: { who: ['manoli', 'jacob'], name: '家传的草药', text: '马诺利拿出家传的草药，雅各布说这是乱来。两人争了一路，病人倒是都好了。' },
  stars: { who: ['sofia', 'manoli'], name: '看星星', text: '他教她认哪颗星能带船回家，她给他念托勒密的书。' },
  recipe: { who: ['sofia', 'jacob'], name: '合写一本药方', text: '一个懂希腊文，一个懂阿拉伯文，两本医书对着读，原来说的是同一种药。' },
  contest: { who: ['joao', 'stefan'], name: '比谁射得准', text: '目标是船尾拖着的一只空桶。输的人擦一个月甲板。' },
  africa: { who: ['joao', 'manoli'], name: '非洲有没有尽头', text: '若昂说海岸能一直走到另一片大洋，马诺利说地图上没有。吵得忘了看水深。' },
};

export type PersonalId =
  | 'luka-V' | 'luka-C' | 'manoli-C' | 'manoli-K' | 'stefan-V' | 'stefan-K' | 'jacob-A'
  | 'jacob-T' | 'bene-V' | 'bene-A' | 'sofia-C' | 'sofia-K' | 'joao-T' | 'joao-A'
  | 'luka-T' | 'manoli-V' | 'stefan-C' | 'jacob-V' | 'bene-C' | 'sofia-V' | 'joao-V'
  | 'luka-R' | 'manoli-R' | 'stefan-R' | 'jacob-R' | 'bene-R' | 'sofia-R' | 'joao-R';
export interface Personal {
  id: PersonalId;
  who: CrewId;
  /** Where it happens on arrival; missing for the stories of a stay spent resting in port. */
  port?: PortId;
  from?: number;
  until?: number;
  name: string;
  text: string;
  history?: string;
  /** Two options to choose from; without them the effect just happens. */
  options?: [string, string];
  effect?: string;
  cost?: number;
}
export const PERSONALS: Personal[] = [
  { id: 'luka-V', who: 'luka', port: 'V', name: '同乡会来人', text: '达尔马提亚同乡会的水手听说卢卡回来了，拎着工具箱就上了船。', effect: '船上破损全部免费修好；没有破损，他就跟着练了几天，体力 +1。', history: '史实：威尼斯的达尔马提亚移民刚刚获准成立自己的兄弟会，会员多是水手和工人。' },
  { id: 'luka-C', who: 'luka', port: 'C', name: '弟弟的忌日', text: '卢卡在酒馆喝倒了。今天是他弟弟落海的日子。', options: ['请全船陪他喝，付 40 杜卡特。他胆识 +1', '让他自己待着。下一趟他不能上岗，能力各 −1'], cost: 40 },
  { id: 'manoli-C', who: 'manoli', port: 'C', name: '马诺利回家', text: '女儿躲在门后，差点没认出他。邻居搬来几桶酒，说是自家人的价钱。', effect: '这次靠港，甜酒便宜两成。', history: '史实：克里特的甜酒当时远销整个地中海，一直卖到英国。' },
  { id: 'manoli-K', who: 'manoli', port: 'K', name: '一张旧海图', text: '一位老领航员眼睛花了，把用了一辈子的海图送给马诺利。', effect: '马诺利知识 +1。' },
  { id: 'stefan-V', who: 'stefan', port: 'V', until: 16, name: '替家乡募捐', text: '有人在广场上替阿尔巴尼亚的抵抗军募捐。斯特凡站着听了很久。', options: ['捐 60 杜卡特。他胆识 +1', '不捐。没有变化'], cost: 60, history: '史实：斯坎德培带领阿尔巴尼亚人抵抗奥斯曼二十多年，克鲁亚几次被围都没有失守。' },
  { id: 'stefan-K', who: 'stefan', port: 'K', from: 7, name: '城头换了旗', text: '斯特凡看着城头的旗子，说什么也不肯下船。', effect: '下一趟他不能上岗，能力各 −1，之后胆识 +1。' },
  { id: 'jacob-A', who: 'jacob', port: 'A', name: '老师还在', text: '老医生头发全白了，还记得雅各布背错的那一页。两人谈了一夜，临走他塞来一箱药。', effect: '下一次疫病自动挡住。' },
  { id: 'jacob-T', who: 'jacob', port: 'T', name: '港务官的孩子', text: '港务官的孩子烧了三天，雅各布守了两夜，烧退了。', effect: '港务官写了一封信，下一次海关自动挡住。' },
  { id: 'bene-V', who: 'bene', port: 'V', name: '债主堵在码头', text: '三个债主站在跳板下面，说今天不还钱，谁也别想走。', options: ['替他还 80 杜卡特。他口才 +1', '帮他躲起来。下一趟他不能上岗，能力各 −1'], cost: 80 },
  { id: 'bene-A', who: 'bene', port: 'A', name: '叔父的旧友', text: '威尼斯领事一听他的姓，就让人多摆一副餐具。', effect: '领事打了招呼，下一次海关容易过。', history: '史实：威尼斯在亚历山大港有自己的商馆和领事，替本国商人和苏丹的官员打交道。' },
  { id: 'sofia-C', who: 'sofia', port: 'C', name: '收抄本的人', text: '有人替枢机主教贝萨里翁收希腊抄本，一眼看中了索菲亚的箱子。', options: ['卖一卷，得 120 杜卡特', '只借给他们抄。她口才 +1'], history: '史实：贝萨里翁四处收购希腊抄本，买不到的就请人抄写。他的藏书后来成了威尼斯圣马可图书馆的底子。' },
  { id: 'sofia-K', who: 'sofia', port: 'K', from: 7, name: '父亲的旧居', text: '门牌还在，屋里已经住了别人。新住户把一包旧纸还给了她。', effect: '下一趟她不能上岗，能力各 −1，之后全船知识合计 +1。' },
  { id: 'joao-T', who: 'joao', port: 'T', name: '黄金从哪儿来', text: '若昂和沙漠商队的人比画了半天，问清楚了金砂在路上换过几次手。', effect: '这次靠港，金砂便宜一成半。', history: '史实：西非的黄金靠骆驼商队穿过撒哈拉，运到北非的港口。' },
  { id: 'joao-A', who: 'joao', port: 'A', name: '印度洋的季风', text: '一个从红海来的水手用豆子摆出海岸线，告诉若昂那边的风半年换一次方向。', effect: '若昂知识 +1。他把豆子的样子画了下来。', history: '史实：阿拉伯和印度水手早就靠季风往返印度洋。' },
  // Second half of the game.
  { id: 'luka-T', who: 'luka', port: 'T', from: 11, name: '奴隶市场上的乡音', text: '有人用扎达尔的方言喊救命。是个被海盗掳来的渔民，和卢卡的弟弟差不多年纪。', options: ['出 120 杜卡特赎他回家。卢卡体力、胆识各 +1', '拿不出这笔钱。下一趟卢卡不能上岗，能力各 −1'], cost: 120, history: '史实：北非港口常有被掳来的水手等人赎身，欧洲还有专门筹钱赎人的修会。' },
  { id: 'manoli-V', who: 'manoli', port: 'V', from: 11, name: '女儿的婚事', text: '马诺利的女儿要嫁给威尼斯城里一位希腊裁缝。他坐在跳板上算嫁妆，算了一遍又一遍。', options: ['添 100 杜卡特嫁妆。他知识 +1', '帮不上忙。下一趟他不能上岗，能力各 −1'], cost: 100, history: '史实：君士坦丁堡陷落以后，许多希腊人搬到威尼斯，城里的希腊人越来越多。' },
  { id: 'stefan-C', who: 'stefan', port: 'C', from: 16, name: '斯坎德培死了', text: '消息是一条运粮船带来的。斯特凡一个人在城墙上坐到天亮。', effect: '下一趟他不能上岗，能力各 −1，之后胆识 +1。', history: '史实：斯坎德培在威尼斯的要塞莱什病逝，据说死于疟疾。十年后，克鲁亚也失守了。' },
  { id: 'jacob-V', who: 'jacob', port: 'V', from: 17, name: '医书译完了', text: '雅各布把老师的医书译完了最后一页。一位印书匠翻了翻，问卖不卖。', options: ['卖给印书匠，得 150 杜卡特', '再校一遍。他知识 +1'], history: '史实：印刷机到了威尼斯以后，这座城很快成了欧洲印书最多的地方之一，医书也卖得好。' },
  { id: 'bene-C', who: 'bene', port: 'C', from: 11, name: '又见牌桌', text: '贝内代托在酒馆门口站住了。里面有人认出他，笑着替他拉开了椅子。', options: ['掏 80 杜卡特请大家喝酒，拉他走。他胆识 +1', '让他自己决定。他看了一会儿，走开了'], cost: 80 },
  { id: 'sofia-V', who: 'sofia', port: 'V', from: 16, name: '主教的书箱', text: '枢机主教把一箱箱希腊抄本送给了威尼斯。索菲亚在清单上找到了父亲抄的那一卷。', effect: '她天天去读，回来讲给大家听。全船知识合计 +1。', history: '史实：贝萨里翁把藏书赠给威尼斯，七百多卷里大半是希腊文。' },
  { id: 'joao-V', who: 'joao', port: 'V', from: 11, name: '修士画的世界', text: '小岛修道院里挂着一幅圆圆的世界地图，上面的非洲四面是海。若昂看了整整一下午。', effect: '若昂知识 +1。', history: '史实：修士毛罗在威尼斯的小岛上画了这幅大地图，还替葡萄牙国王画过一幅副本，送去了里斯本。' },
];
/** Stories of a stay spent resting in port (架空), at most one per rest, one per person per game. */
export const RESTS: Personal[] = [
  { id: 'luka-R', who: 'luka', name: '换帆', text: '闲着没事，卢卡带人把旧帆拆下来，一针一针缝补了好几天。', effect: '船上破损修好一处；船好好的，他就体力 +1。' },
  { id: 'manoli-R', who: 'manoli', name: '码头讲古', text: '马诺利在码头上讲他年轻时碰见的风暴，听的人越围越多。一位老船长听完，拉他去喝了一杯。', effect: '马诺利知识 +1。' },
  { id: 'stefan-R', who: 'stefan', name: '码头练弩', text: '斯特凡把弩手拉到码头尽头，对着木桶练了一整个月。', effect: '斯特凡胆识 +1。' },
  { id: 'jacob-R', who: 'jacob', name: '码头义诊', text: '雅各布在码头上给穷苦的水手看病，不收钱。有人送来一包晒干的草药。', effect: '下一次疫病自动挡住。' },
  { id: 'bene-R', who: 'bene', name: '牌桌边的消息', text: '贝内代托说只是去酒馆坐坐。回来时钱袋空了，脑子里倒装满了各港的行情。', options: ['替他付掉 40 杜卡特酒钱。他口才 +1', '扣他的工钱。下一趟他不能上岗，能力各 −1'], cost: 40 },
  { id: 'sofia-R', who: 'sofia', name: '替人抄书', text: '有位书商听说船上有人懂希腊文，抱着一摞书来找索菲亚。', options: ['接下这份活，得 60 杜卡特', '只借来读。她知识 +1'] },
  { id: 'joao-R', who: 'joao', name: '画航线', text: '若昂把走过的航线一条条画在羊皮上，标出了每处暗礁和水深。', effect: '他把图挂在舱里。全船知识合计 +1。' },
];
export const PERSONAL = Object.fromEntries([...PERSONALS, ...RESTS].map((p) => [p.id, p])) as Record<PersonalId, Personal>;
