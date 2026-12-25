// Level 1 「开元驼队」: Chang'an <-> Samarkand, about 732 AD.
// Facts used on cards are tagged 史实 in the UI; people, lines and outcomes are 架空.

import { tx } from '../../shared/i18n';

export type PersonId = 'camel' | 'smith' | 'guard' | 'interp' | 'guide' | 'doctor' | 'archer' | 'jade';
export type Category = 'bandit' | 'official' | 'weather' | 'disease' | 'good' | 'trait';

export interface Person {
  id: PersonId;
  name: string;
  role: string;
  /** One character drawn on the portrait. */
  color: string;
  bio: string;
  languages: string;
  culture: string;
  ride: string;
  /** Disaster kinds this person can block at level 1. Upgrades may add more; all kinds share one pool of slots. */
  blocks: BlockCategory[];
  /** Skill slots at level 1: each slot blocks one card, refilled at the end of a one-way journey. */
  slots: number;
  /** Other level-1 abilities. */
  cargo?: number;
  sell?: number;
  /** Weather costs half the cargo. */
  weatherHalf?: boolean;
  /** Level-1 ability in words, if any besides blocking. */
  perk?: string;
  /** Met on the road on this round trip; not in the first draft. */
  joinTrip?: number;
  /** Where the recruit is met, as a short pitch. */
  pitch?: string;
  /** Two choices for each of levels 2, 3 and 4. */
  upgrades: [[Upgrade, Upgrade], [Upgrade, Upgrade], [Upgrade, Upgrade], [Upgrade, Upgrade]];
}

/** One upgrade choice. Every field adds to the person's level-1 numbers. */
export interface Upgrade {
  id: string;
  name: string;
  text: string;
  slots?: number;
  blocks?: BlockCategory;
  cargo?: number;
  sell?: number;
  /** Silver gained each time this person blocks a card. */
  loot?: number;
  /** First cargo loss on each one-way journey: get up to this many loads back. */
  recover?: number;
  /** First loss to bandits on each one-way journey: all of it chased down and taken back. */
  chase?: boolean;
  /** Every other member on the road gains this much extra 阅历 per round trip. */
  teach?: number;
  /** Once per one-way journey, someone who would fall sick is only hurt. */
  rescue?: boolean;
  /** Buying price falls by this share. */
  discount?: number;
  /** Silver earned on every leg. */
  perLeg?: number;
  /** Dangerous legs of the times draw no extra card. */
  avoidPeril?: boolean;
  /** Good cards come this many times as often. */
  luck?: number;
  /** On the falcon legs, once per one-way journey, the first bad card is redrawn. */
  falcon?: boolean;
  /** After this person blocks bandits, no bandit cards on the next two legs. */
  awe?: boolean;
  /** The first hard leg of each one-way journey draws one card fewer. */
  shortcut?: boolean;
  /** Once per round trip, kinsmen answer a whistling arrow and stop a card nobody else can. */
  kin?: boolean;
  /** Luxury goods catch half as many eyes. */
  escort?: boolean;
  /** Officials' money demands are halved. */
  halfFine?: boolean;
  /** While on the road: hurt people lose no slot and pay no medicine. */
  medic?: boolean;
  /** Weather costs no cargo. */
  weatherSafe?: boolean;
}

const slot = (id: string): Upgrade => ({ id, name: tx('熟手', 'Seasoned'), text: tx('技能格 +1', 'Skill slots +1'), slots: 1 });

export type BlockCategory = Exclude<Category, 'good' | 'trait'>;

export const LEADER = {
  name: tx('康拂耽延', 'Kang Fudanyan'),
  role: tx('萨宝', 'Sabao'),
  color: '#8a5a12',
  bio: tx('撒马尔罕康国人，跟着师傅学做买卖，接下了他在长安西市的铺子和驼队。萨宝是唐人对粟特商队首领的称呼。', 'From the Kang country, Samarkand. Learned trade from his master and took over his shop in Chang’an’s Western Market and his camel train. Sabao is what the Tang called the head of a Sogdian caravan.'),
};

export const MASTER = { name: tx('史伏延', 'Shi Fuyan'), color: '#6d5a7a' };

export const PEOPLE: Person[] = [
  {
    id: 'camel',
    name: tx('骨咄禄', 'Kutlug'),
    role: tx('驼夫', 'Camel driver'),
    color: '#a0672c',
    bio: tx('伊州一带的突厥牧人，带着头驼「白额」。驼群跟他比跟谁都亲。', 'A Turkic herdsman from around Yizhou, with his lead camel White Brow. The camels are closer to him than to anyone.'),
    languages: tx('突厥语、几句粟特语', 'Turkic, a few words of Sogdian'),
    culture: tx('突厥，拜腾格里', 'Turkic, worships Tengri'),
    ride: tx('双峰驼', 'Bactrian camel'),
    blocks: [],
    slots: 0,
    cargo: 3,
    perk: tx('驮位 +3', 'Loads +3'),
    upgrades: [
      [
        { id: 'camel-a', name: tx('添驼', 'More camels'), text: tx('驮位 +2', 'Loads +2'), cargo: 2 },
        { id: 'camel-b', name: tx('驼知风', 'Camel sense'), text: tx('能挡天气，技能格 +1（老驼伏地埋口鼻，就是风沙要来）', 'Blocks weather, skill slots +1 (when an old camel lies down and buries its nose, a sandstorm is coming)'), blocks: 'weather', slots: 1 },
      ],
      [
        { id: 'camel-c', name: tx('再添驼', 'Even more camels'), text: tx('驮位 +2', 'Loads +2'), cargo: 2 },
        { id: 'camel-d', name: tx('老驼识途', 'Old camels know the way'), text: tx('每个单程第一次丢货，走散的骆驼自己找回来，最多找回 2 驮', 'First time goods are lost on each journey, stray camels find their way back with up to 2 loads'), recover: 2 },
      ],
      [
        { id: 'camel-e', name: tx('驼群', 'Herd'), text: tx('驮位 +3（族里借来一群骆驼）', 'Loads +3 (camels borrowed from his clan)'), cargo: 3 },
        { id: 'camel-f', name: tx('牧人亲友', 'Herder friends'), text: tx('好事多见一半（沿途的突厥牧人常来做买卖、报消息）', 'Good events 50% more often (Turkic herders along the way come to trade and bring news)'), luck: 1.5 },
      ],
      [
        { id: 'camel-g', name: tx('部落接应', 'Clan support'), text: tx('能挡盗匪，技能格 +1（沿途的突厥族人出来接应）', 'Blocks bandits, skill slots +1 (Turkic kin along the road ride out to meet you)'), blocks: 'bandit', slots: 1 },
        { id: 'camel-h', name: tx('驼毛生意', 'Camel wool'), text: tx('卖价 +10%（路上剪驼毛捎着卖）', 'Sale prices +10% (camel wool shorn and sold along the way)'), sell: 0.1 },
      ],
    ],
  },
  {
    id: 'smith',
    name: tx('何十三娘', 'He Shisanniang'),
    role: tx('工匠', 'Craftswoman'),
    color: '#9a4f7a',
    bio: tx('何国人，长安西市的银匠兼鞍匠。丈夫死在路上后，她自己接着跑商。', 'From the Sogdian He country, a silversmith and saddler in the Western Market. After her husband died on the road she went on trading alone.'),
    languages: tx('粟特语、汉语', 'Sogdian, Chinese'),
    culture: tx('祆教', 'Zoroastrian'),
    ride: tx('骑驴', 'Rides a donkey'),
    blocks: [],
    slots: 0,
    cargo: 2,
    weatherHalf: true,
    perk: tx('驮位 +2，天气丢货减半', 'Loads +2, weather losses halved'),
    upgrades: [
      [
        { id: 'smith-a', name: tx('油布裹货', 'Oilcloth wraps'), text: tx('驮位 +1，天气不丢货', 'Loads +1, weather loses no goods'), cargo: 1, weatherSafe: true },
        { id: 'smith-b', name: tx('银匠手艺', 'Silversmith'), text: tx('卖价 +10%（自己打磨的银器更好卖）', 'Sale prices +10% (silver she polished herself sells better)'), sell: 0.1 },
      ],
      [
        { id: 'smith-c', name: tx('加宽鞍架', 'Wider saddle frames'), text: tx('驮位 +2', 'Loads +2'), cargo: 2 },
        { id: 'smith-d', name: tx('修鞍补车', 'Saddle repairs'), text: tx('能挡天气，技能格 +1', 'Blocks weather, skill slots +1'), blocks: 'weather', slots: 1 },
      ],
      [
        { id: 'smith-e', name: tx('金银作坊', 'Metal workshop'), text: tx('卖价 +15%（路上就把粗货打成细货）', 'Sale prices +15% (works rough goods into fine ones on the road)'), sell: 0.15 },
        { id: 'smith-f', name: tx('行家进货', 'Expert buyer'), text: tx('驮位 +2，进货价 −10%（看得出货的成色，会压价）', 'Loads +2, buying prices −10% (judges quality and drives a bargain)'), cargo: 2, discount: 0.1 },
      ],
      [
        { id: 'smith-g', name: tx('官府匠籍', 'Registered artisan'), text: tx('能挡官府，技能格 +1（替都护府打过器物，关吏认得他）', 'Blocks officials, skill slots +1 (she made things for the command; the pass guards know her)'), blocks: 'official', slots: 1 },
        { id: 'smith-h', name: tx('再加鞍架', 'More saddle frames'), text: tx('驮位 +3', 'Loads +3'), cargo: 3 },
      ],
    ],
  },
  {
    id: 'guard',
    name: tx('张怀义', 'Zhang Huaiyi'),
    role: tx('护卫', 'Guard'),
    color: '#b3412e',
    bio: tx('凉州人，在安西当过十年镇兵，左手少两根指头，去过碎叶。', 'From Liangzhou. Ten years a garrison soldier in Anxi, two fingers missing on his left hand; he has been as far as Suyab.'),
    languages: tx('汉语、军中突厥语', 'Chinese, army Turkic'),
    culture: tx('汉人，信佛', 'Han Chinese, Buddhist'),
    ride: tx('骑马', 'Rides a horse'),
    blocks: ['bandit'],
    slots: 2,
    upgrades: [
      [slot('guard-a'), { id: 'guard-b', name: tx('教头', 'Drill master'), text: tx('同行的伙伴每个来回各多 +1 阅历（路上教他们使刀骑射）', 'Each companion gets +1 more XP per round trip (he teaches them blade and bow on the way)'), teach: 1 }],
      [{ id: 'guard-c', name: tx('押镖', 'Escort'), text: tx('带着名贵货时，招眼牌少来一半（贵货由他贴身押着，外人看不出来）', 'With luxury goods aboard, “showy goods” cards come half as often (he guards them so closely nobody notices)'), escort: true }, slot('guard-d')],
      [
        { id: 'guard-e', name: tx('百战', 'Veteran'), text: tx('技能格 +2', 'Skill slots +2'), slots: 2 },
        { id: 'guard-f', name: tx('军中旧识', 'Army friends'), text: tx('能挡官府（关上的守卒多是旧日袍泽，打个招呼就放行）', 'Blocks officials (many pass guards are old comrades; a greeting is enough)'), blocks: 'official' },
      ],
      [
        { id: 'guard-g', name: tx('陌刀手', 'Long-blade fighter'), text: tx('技能格 +3', 'Skill slots +3'), slots: 3 },
        { id: 'guard-h', name: tx('金疮药', 'Wound salve'), text: tx('能挡疾病（军中的伤药方子）', 'Blocks disease (the army’s recipe for wounds)'), blocks: 'disease' },
      ],
    ],
  },
  {
    id: 'interp',
    name: tx('米娑匐', 'Mi Suofu'),
    role: tx('译语人', 'Interpreter'),
    color: '#3b6fb6',
    bio: tx('米国人，生在西州，少年时给市上牙郎跑腿，记得住每座城的税和规矩。', 'From the Sogdian Mi country, born in Xizhou. Ran errands for market brokers as a child, and remembers every town’s taxes and rules.'),
    languages: tx('粟特语、汉语、突厥语、龟兹语', 'Sogdian, Chinese, Turkic, Kuchean'),
    culture: tx('祆教', 'Zoroastrian'),
    ride: tx('骑马', 'Rides a horse'),
    blocks: ['official'],
    slots: 2,
    sell: 0.1,
    perk: tx('卖价 +10%', 'Sale prices +10%'),
    upgrades: [
      [slot('interp-a'), { id: 'interp-b', name: tx('牙郎门路', 'Broker contacts'), text: tx('卖价再 +10%', 'Sale prices another +10%'), sell: 0.1 }],
      [{ id: 'interp-c', name: tx('揽货', 'Freight'), text: tx('驮位 +2（替人捎带货物）', 'Loads +2 (carries goods for others)'), cargo: 2 }, slot('interp-d')],
      [
        { id: 'interp-e', name: tx('胡汉通事', 'Man of two worlds'), text: tx('技能格 +2', 'Skill slots +2'), slots: 2 },
        { id: 'interp-f', name: tx('识药名', 'Knows drug names'), text: tx('能挡疾病（读得懂胡汉两种药方）', 'Blocks disease (reads both Chinese and foreign prescriptions)'), blocks: 'disease' },
      ],
      [
        { id: 'interp-g', name: tx('大通事', 'Master interpreter'), text: tx('卖价 +15%', 'Sale prices +15%'), sell: 0.15 },
        { id: 'interp-h', name: tx('问路', 'Asking the way'), text: tx('能挡天气（会说沿途各地的话，问得到避风的路）', 'Blocks weather (speaks every tongue on the road and learns where to shelter)'), blocks: 'weather' },
      ],
    ],
  },
  {
    id: 'guide',
    name: tx('白苏伐', 'Bai Sufa'),
    role: tx('向导', 'Guide'),
    color: '#2a8a6a',
    bio: tx('龟兹人，白姓是龟兹王族之姓。家里供养过克孜尔的石窟，翻过三次葱岭。', 'From Kucha; Bai is the name of its royal house. His family sponsored caves at Kizil, and he has crossed the Pamirs three times.'),
    languages: tx('龟兹语、汉语、粟特语', 'Kuchean, Chinese, Sogdian'),
    culture: tx('龟兹佛教', 'Kuchean Buddhist'),
    ride: tx('牵驴步行', 'Walks, leading a donkey'),
    blocks: ['weather'],
    slots: 2,
    upgrades: [
      [slot('guide-a'), { id: 'guide-b', name: tx('认得小路', 'Back paths'), text: tx('能挡盗匪（绕开马贼常守的谷口）', 'Blocks bandits (avoids the gorges where they lie in wait)'), blocks: 'bandit' }],
      [{ id: 'guide-c', name: tx('走旧道', 'The old road'), text: tx('时局险段不再多抽灾难牌（认得绕开乱兵的旧路）', 'Dangerous stretches draw no extra card (he knows old roads around the soldiers)'), avoidPeril: true }, slot('guide-d')],
      [
        { id: 'guide-e', name: tx('三翻葱岭', 'Three times over the Pamirs'), text: tx('技能格 +2', 'Skill slots +2'), slots: 2 },
        { id: 'guide-f', name: tx('抄近路', 'Shortcut'), text: tx('每个单程第一段难走的路（大沙碛或翻葱岭）少抽一张牌', 'The first hard leg of each journey (great desert or Pamirs) draws one card fewer'), shortcut: true },
      ],
      [
        { id: 'guide-g', name: tx('葱岭老马', 'Pamir veteran'), text: tx('技能格 +3', 'Skill slots +3'), slots: 3 },
        { id: 'guide-h', name: tx('识草药', 'Herb lore'), text: tx('能挡疾病（认得山里治病的草）', 'Blocks disease (knows the healing plants of the mountains)'), blocks: 'disease' },
      ],
    ],
  },
  {
    id: 'doctor',
    name: tx('安诺娑', 'An Nuosuo'),
    role: tx('医者', 'Healer'),
    color: '#6a55a8',
    bio: tx('波斯景教徒，长安波斯寺的医僧，随身带着底也伽（解毒药）。', 'A Church of the East Christian from Persia, monk-physician at the Persian Temple in Chang’an. Carries theriac, an antidote.'),
    languages: tx('叙利亚语、波斯语、汉语', 'Syriac, Persian, Chinese'),
    culture: tx('景教', 'Church of the East'),
    ride: tx('骑驴', 'Rides a donkey'),
    blocks: ['disease'],
    slots: 2,
    upgrades: [
      [slot('doctor-a'), { id: 'doctor-b', name: tx('包扎', 'Bandaging'), text: tx('队里受伤不掉技能格、不花药钱', 'Injuries cost no skill slot and no medicine money'), medic: true }],
      [{ id: 'doctor-c', name: tx('观天候', 'Weather signs'), text: tx('能挡天气（医书里有看云气、辨风候的法子，提前避开风雪）', 'Blocks weather (his medical books teach reading cloud and wind to avoid storms)'), blocks: 'weather' }, slot('doctor-d')],
      [
        { id: 'doctor-e', name: tx('名医', 'Famous doctor'), text: tx('技能格 +2', 'Skill slots +2'), slots: 2 },
        { id: 'doctor-f', name: tx('妙手回春', 'Miracle cure'), text: tx('每个单程一次：有人本该病倒离队，救回来只算受伤；卖价 +5%', 'Once per journey, someone about to fall sick and leave is only hurt instead; sale prices +5%'), rescue: true, sell: 0.05 },
      ],
      [
        { id: 'doctor-g', name: tx('神医', 'Great physician'), text: tx('技能格 +3', 'Skill slots +3'), slots: 3 },
        { id: 'doctor-h', name: tx('胡药生意', 'Foreign drug trade'), text: tx('卖价 +10%，驮位 +1', 'Sale prices +10%, loads +1'), sell: 0.1, cargo: 1 },
      ],
    ],
  },
  {
    id: 'archer',
    name: tx('炽俟啜', 'Chisi Chuo'),
    role: tx('弓手', 'Archer'),
    color: '#8a5a2a',
    bio: tx('葛逻禄炽俟部的射手。部落在北庭以西的草原游牧，他替过路的驼队放哨挣钱。', 'A marksman of the Chisi clan of the Karluks, who herd on the steppe west of Beiting. He has earned money as a lookout for passing caravans.'),
    languages: tx('突厥语、粟特语', 'Turkic, Sogdian'),
    culture: tx('草原游牧，拜天神', 'Steppe herder, worships the sky god'),
    ride: tx('骑马', 'Rides a horse'),
    blocks: ['bandit', 'disease'],
    slots: 2,
    joinTrip: 4,
    pitch: tx('在龟兹城外的马市上，一个葛逻禄射手拦住驼队：「路上的马贼我认得一半，草原上治病的偏方我也会几个。」', 'At the horse market outside Kucha a Karluk archer stops the caravan: “I know half the horse thieves on this road, and a few steppe cures too.”'),
    upgrades: [
      [slot('archer-a'), { id: 'archer-b', name: tx('呼朋引类', 'Call the kin'), text: tx('在天山南道、塔里木北缘（葛逻禄牧地附近），每个单程一次：没人能挡的坏事来时，他射响箭召来族人挡下；怛罗斯之后叫不来了', 'On the Tianshan South Road and Northern Tarim (near Karluk pastures), once per journey: when a trouble comes that no one can block, his whistling arrow calls kinsmen to stop it. After Talas they no longer come'), kin: true }],
      [slot('archer-c'), { id: 'archer-d', name: tx('追回', 'Give chase'), text: tx('每个单程第一次被盗匪抢走的货，他带人追回来', 'The first goods bandits take on each journey, he leads a party to win back'), chase: true }],
      [
        { id: 'archer-e', name: tx('神射', 'Sharpshooter'), text: tx('技能格 +2', 'Skill slots +2'), slots: 2 },
        { id: 'archer-f', name: tx('猎鹰探路', 'Scouting falcon'), text: tx('在河西走廊、莫贺延碛，每个单程一次：抽到坏事时放鹰探路，换一张重抽', 'In the Hexi Corridor and the Moheyan Desert, once per journey: when a trouble is drawn, his falcon scouts ahead and another card is drawn instead'), falcon: true },
      ],
      [
        { id: 'archer-g', name: tx('百步穿杨', 'Hits a willow leaf'), text: tx('技能格 +3', 'Skill slots +3'), slots: 3 },
        { id: 'archer-h', name: tx('鸣镝立威', 'Dreaded arrow'), text: tx('他挡下一张盗匪牌后，马贼认得这支响箭，接下来两段路不再有盗匪牌', 'After he blocks a bandit card, thieves know his whistling arrow: no bandit cards on the next two legs'), awe: true },
      ],
    ],
  },
  {
    id: 'jade',
    name: tx('尉迟苏罗', 'Yuchi Suluo'),
    role: tx('玉匠', 'Jade carver'),
    color: '#3a7a8a',
    bio: tx('于阗人，尉迟是于阗王族之姓。在龟兹替安西都护府的官人琢玉，想跟驼队去长安见见世面。', 'From Khotan; Yuchi is the name of its royal house. He carves jade for Anxi officials in Kucha and wants to see Chang’an.'),
    languages: tx('于阗语、汉语、粟特语', 'Khotanese, Chinese, Sogdian'),
    culture: tx('于阗佛教', 'Khotanese Buddhist'),
    ride: tx('骑驴，自带两峰驮玉的骆驼', 'Rides a donkey, brings two camels for jade'),
    blocks: ['official'],
    slots: 1,
    cargo: 2,
    perk: tx('自带骆驼，多装 2 驮', 'Brings camels, 2 more loads'),
    joinTrip: 4,
    pitch: tx('龟兹的玉作坊里，一个于阗玉匠收拾好了行囊：「我带着两峰骆驼，都护府的官人也认得我。」', 'In a jade workshop in Kucha a Khotanese carver has packed his bags: “I bring two camels, and the officials at the command know me.”'),
    upgrades: [
      [slot('jade-a'), { id: 'jade-b', name: tx('再添两峰', 'Two more camels'), text: tx('再多装 2 驮', '2 more loads again'), cargo: 2 }],
      [{ id: 'jade-c', name: tx('识玉', 'Jade expert'), text: tx('卖价 +10%', 'Sale prices +10%'), sell: 0.1 }, { id: 'jade-d', name: tx('王府文书', 'Palace papers'), text: tx('能挡疾病（于阗王府的通行文书，沿途寺院收留）', 'Blocks disease (travel papers from the Khotan court open the monasteries on the way)'), blocks: 'disease' }],
      [
        { id: 'jade-e', name: tx('都护府熟人', 'Friends at the command'), text: tx('技能格 +2', 'Skill slots +2'), slots: 2 },
        { id: 'jade-f', name: tx('玉作坊', 'Jade workshop'), text: tx('驮位 +2，卖价 +5%', 'Loads +2, sale prices +5%'), cargo: 2, sell: 0.05 },
      ],
      [
        { id: 'jade-g', name: tx('于阗王府', 'Khotan court'), text: tx('技能格 +3', 'Skill slots +3'), slots: 3 },
        { id: 'jade-h', name: tx('玉换平安', 'Jade for peace'), text: tx('官府要钱一律减半，卖价 +10%（拿小块玉打点）', 'Officials’ demands halved, sale prices +10% (small jades smooth the way)'), halfFine: true, sell: 0.1 },
      ],
    ],
  },
];

/** The two people met on the road, and when. */
export const RECRUITS: PersonId[] = ['archer', 'jade'];
export const RECRUIT_TRIP = 4;
/** City index where they are met on the outbound journey (龟兹). */
export const RECRUIT_CITY = 4;

export const PERSON = Object.fromEntries(PEOPLE.map((p) => [p.id, p])) as Record<PersonId, Person>;


export const CATEGORY_NAME: Record<Category, string> = {
  bandit: tx('盗匪', 'bandits'),
  official: tx('官府', 'officials'),
  weather: tx('天气', 'weather'),
  disease: tx('疾病', 'disease'),
  good: tx('好事', 'good news'),
  trait: tx('特质', 'personal'),
};

export interface City {
  id: string;
  name: string;
  /** Old name and modern place. */
  sub: string;
  lon: number;
  lat: number;
  note: string;
}

export const CITIES: City[] = [
  { id: 'changan', name: tx('长安', 'Chang’an'), sub: tx('今西安', 'now Xi’an'), lon: 108.94, lat: 34.27, note: tx('唐都。西市胡商云集，粟特人在这里开铺、立祆祠。', 'The Tang capital. Foreign merchants crowd the Western Market; Sogdians keep shops here and have built fire temples.') },
  { id: 'liangzhou', name: tx('凉州', 'Liangzhou'), sub: tx('今武威', 'now Wuwei'), lon: 102.64, lat: 37.93, note: tx('河西第一大城，粟特聚落很多，以马市出名。', 'The greatest city of Hexi, with many Sogdians, famous for its horse market.') },
  { id: 'shazhou', name: tx('沙州', 'Shazhou'), sub: tx('敦煌', 'Dunhuang'), lon: 94.66, lat: 40.14, note: tx('有粟特人聚居的从化乡，莫高窟香火正盛。', 'Sogdians live together in Conghua township, and the Mogao Caves are full of incense.') },
  { id: 'xizhou', name: tx('西州', 'Xizhou'), sub: tx('高昌，今吐鲁番', 'Gaochang, now Turfan'), lon: 89.53, lat: 42.85, note: tx('盛产葡萄酒和棉布（叠布）。夏天极热，古称火州。', 'Rich in grape wine and cotton cloth. Summers are so hot it was called the Fire Prefecture.') },
  { id: 'qiuci', name: tx('龟兹', 'Kucha'), sub: tx('今库车', 'now Kuqa'), lon: 82.96, lat: 41.72, note: tx('安西都护府所在。龟兹乐舞名动长安。', 'Seat of the Anxi Protectorate. Its music and dance are famous in Chang’an.') },
  { id: 'shule', name: tx('疏勒', 'Shule'), sub: tx('今喀什', 'now Kashgar'), lon: 75.99, lat: 39.47, note: tx('安西四镇之一，翻葱岭前最后的大绿洲。', 'One of the Four Garrisons of Anxi, the last large oasis before the Pamirs.') },
  { id: 'samarkand', name: tx('撒马尔罕', 'Samarkand'), sub: tx('康国', 'Kang country'), lon: 66.96, lat: 39.65, note: tx('粟特第一大城，712 年起被大食占据，城里城外战事不断。', 'The first city of Sogdiana. In Arab hands since 712, with fighting in and around it ever since.') },
];

/** Extra points so each leg follows the real road, not a straight line. Index i = leg from city i to i+1. */
export const LEG_VIA: [number, number][][] = [
  [
    [106.7, 34.9],
    [104.6, 35.6],
    [103.8, 36.06],
  ],
  [
    [100.45, 38.93],
    [98.5, 39.74],
    [95.8, 40.5],
  ],
  [
    [93.5, 42.83],
    [91.5, 43.0],
  ],
  [
    [86.57, 42.06],
    [84.5, 41.9],
  ],
  [
    [80.26, 41.17],
    [78.0, 40.0],
  ],
  [
    [74.3, 40.0],
    [72.8, 40.5],
    [69.6, 40.28],
  ],
];

export const LEG_NAME = [tx('陇山道', 'Longshan Road'), tx('河西走廊', 'Hexi Corridor'), tx('莫贺延碛（qì）', 'Moheyan Desert'), tx('天山南道', 'Tianshan South Road'), tx('塔里木北缘', 'Northern Tarim'), tx('葱岭', 'Pamirs')];

/** Legs (1..6) that draw two cards instead of one. */
export const HARD_LEGS = [3, 6];

export interface EventCard {
  id: string;
  name: string;
  cat: Category;
  /** Legs 1..6 where the card can be drawn; empty = any leg. */
  legs: number[];
  text: string;
  /** Loss when nobody blocks it. */
  loss?: { cargo?: number; money?: number; hurt?: number; lux?: number };
  /** Only drawn, as an extra card, while the caravan carries luxury goods. */
  lux?: boolean;
  /** Set on a copy drawn as a dangerous leg's extra card: why the leg is dangerous. */
  peril?: string;
  /** Set on a copy drawn after the falcon scouted: the card it replaced. */
  scouted?: string;
  /** Good card effect. */
  good?: 'convoy' | 'heal' | 'festival' | 'buyer' | 'money' | 'barter' | 'recruit' | 'xp' | 'charge' | 'feud' | 'duel';
  /** Only drawn from this round trip on. */
  fromTrip?: number;
  /** A famous event of one round trip's era: only drawn on that round trip. */
  onTrip?: number;
  /** Only on the two trips with the master, which name their cards. */
  practice?: boolean;
  /** Barter cards: the road good offered. */
  offers?: GoodId;
  amount?: number;
  /** Trait cards: only drawn when one of these people is in the caravan. */
  who?: PersonId[];
  /** Only drawn when all of `who` are on the road together. */
  whoAll?: boolean;
  /** 'xp' cards: who gains 阅历 (default: everyone in `who` who is there). */
  xpTo?: PersonId[];
  why?: string;
  goodText?: string;
  history: string;
}

export const EVENTS: EventCard[] = [
  // What there is to see on the two trips with the master.
  {
    id: 'l-kaiyuan',
    name: tx('开远门外的石堠（hòu）', 'The stone outside Kaiyuan Gate'),
    cat: 'good',
    legs: [1],
    practice: true,
    text: tx('长安城西的开远门外立着一座石堠，写着西去安西九千九百里。师傅拍拍石头：「一万里还差一百，不算远。」', 'Outside Kaiyuan Gate, west of Chang’an, a stone reads: 9,900 li west to Anxi. Your master pats it. “A hundred short of ten thousand. Not so far.”'),
    goodText: tx('卖胡饼的老汉塞给你两张热饼，祝你头一回出门顺利', 'An old flatbread seller presses two warm loaves on you and wishes you luck on your first journey'),
    history: tx('唐代开远门外立有里程堠，题西去安西九千九百里，意思是告诉远行的人，此去不到万里。', 'A Tang milestone outside Kaiyuan Gate gave the distance to Anxi as 9,900 li, to tell travellers that the road was less than ten thousand.'),
  },
  {
    id: 'l-weicheng',
    name: tx('渭城折柳', 'Willow twigs at Weicheng'),
    cat: 'good',
    legs: [1],
    practice: true,
    text: tx('快到长安了，渭城的客舍外，有人折了柳枝送朋友西去。师傅看了一会儿，说自己老了，往后这条路该你带着他们走。', 'Almost home. Outside an inn at Weicheng someone breaks a willow twig for a friend going west. Your master watches a while and says he is old; from now on you will lead the others along this road.'),
    goodText: tx('回到长安，师傅就把铺子和驼队交给你', 'Back in Chang’an your master will hand you the shop and the caravan'),
    history: tx('唐人送人西行，常送到渭城，折柳赠别。王维诗：「渭城朝雨浥轻尘，客舍青青柳色新。」', 'People of Tang saw friends off to the west at Weicheng with a broken willow twig. Wang Wei wrote: “Morning rain at Weicheng settles the light dust; by the inn the willows are green and new.”'),
  },
  {
    id: 'l-ancheng',
    name: tx('安城赛祆（xiān）', 'Fire festival in An town'),
    cat: 'good',
    legs: [2],
    practice: true,
    text: tx('沙州城东的安城里住着粟特同乡，今天正好赛祆神，鼓声响了一夜。师傅带你认了几位买家。', 'Your Sogdian countrymen live in An town, east of Shazhou, and tonight is the festival of their god. The drums go on all night, and your master introduces you to several buyers.'),
    good: 'festival',
    history: tx('敦煌文书记载，沙州城东有粟特人聚居的从化乡，安城里有祆祠，赛祆时要供酒食、燃灯。', 'Dunhuang manuscripts tell of Sogdians living in Conghua township east of Shazhou, with a Zoroastrian temple in An town. At the festival people offered wine and food and lit lamps.'),
  },
  {
    id: 'jiuyuan',
    name: tx('旧怨', 'Old grudge'),
    cat: 'trait',
    legs: [],
    fromTrip: 3,
    who: ['guard', 'archer'],
    whoAll: true,
    why: tx('张怀义和炽俟啜同在一队', 'Zhang Huaiyi and Chisi Chuo are in the team together'),
    text: tx('篝火边说起北庭旧事，张怀义当年守过的烽燧，正是葛逻禄人来抢过的。两人越吵越凶，谁也不肯听谁的。', 'By the fire the talk turns to Beiting. The beacon tower Zhang Huaiyi once held was the one Karluks came to raid. The quarrel grows and neither will listen.'),
    good: 'feud',
    goodText: tx('两人这一程各少一格技能；下一趟再一起带上，也许能和解', 'Both have one skill slot fewer this journey. Take them together next trip and they may make peace'),
    history: tx('开元年间葛逻禄诸部时附时叛，北庭一带唐军与之多有交兵。', 'In the Kaiyuan era the Karluk tribes sided with the Tang one year and rebelled the next, and there was much fighting around Beiting.'),
  },
  {
    id: 'bijian',
    name: tx('比箭', 'Archery match'),
    cat: 'trait',
    legs: [],
    fromTrip: 3,
    who: ['guard', 'archer'],
    whoAll: true,
    why: tx('张怀义和炽俟啜又被带到一起', 'Zhang Huaiyi and Chisi Chuo are together again'),
    text: tx('歇脚时炽俟啜要比箭，张怀义应了。三箭下来不分高低，两人对着大笑，从此以兄弟相称。', 'At a rest stop Chisi Chuo challenges Zhang Huaiyi to shoot. Three arrows each and no winner. They burst out laughing and call each other brother from then on.'),
    good: 'duel',
    goodText: tx('两人各 +1 阅历，下一张坏事两人并肩挡住', 'Both +1 XP, and side by side they block the next trouble'),
    history: tx('唐军中多有蕃将蕃兵，汉蕃将士同营共事是常事。', 'The Tang army had many foreign generals and soldiers, and Chinese and foreigners often served in the same camp.'),
  },
  {
    id: 'tongxiang',
    name: tx('同乡', 'Countrymen'),
    cat: 'trait',
    legs: [],
    fromTrip: 3,
    who: ['smith', 'interp'],
    whoAll: true,
    why: tx('何十三娘和米娑匐都是粟特人', 'He Shisanniang and Mi Suofu are both Sogdians'),
    text: tx('何家和米家在长安是邻居，两人一路用粟特话说家常，到了市上一个讲价、一个验货，配合得极好。', 'The He and Mi families are neighbours in Chang’an. The two chat in Sogdian all the way, and at the market one bargains while the other checks the goods.'),
    good: 'festival',
    goodText: tx('这一趟终点卖价 +10%', 'Sale prices +10% at the end of this journey'),
    history: tx('长安、洛阳的粟特人多聚居在西市一带，同乡相互扶持。', 'Most Sogdians in Chang’an and Luoyang lived near the western markets and helped one another.'),
  },
  {
    id: 'jiebai',
    name: tx('结拜', 'Sworn brothers'),
    cat: 'trait',
    legs: [],
    fromTrip: 3,
    who: ['guide', 'jade'],
    whoAll: true,
    why: tx('白苏伐和尉迟苏罗都信佛', 'Bai Sufa and Yuchi Suluo are both Buddhists'),
    text: tx('路过一座佛寺，两人一起礼佛，在佛前结拜为兄弟。', 'Passing a monastery, the two worship together and swear brotherhood before the Buddha.'),
    good: 'charge',
    goodText: tx('两人各补回一格技能', 'Both get one skill slot back'),
    history: tx('龟兹、于阗都是西域佛教重镇，两地僧俗往来频繁。', 'Kucha and Khotan were both great centres of Buddhism, and monks and laymen often travelled between them.'),
  },
  {
    id: 'jiaolu',
    name: tx('互教', 'Trading lessons'),
    cat: 'trait',
    legs: [],
    fromTrip: 3,
    who: ['guide', 'camel'],
    whoAll: true,
    why: tx('白苏伐和骨咄禄同在一队', 'Bai Sufa and Kutlug are in the team together'),
    text: tx('白苏伐教骨咄禄认路上的烽燧和水井，骨咄禄教白苏伐看骆驼的脸色辨天气。', 'Bai Sufa shows Kutlug the beacon towers and wells on the way; Kutlug teaches Bai Sufa to read the weather in a camel’s face.'),
    good: 'xp',
    amount: 2,
    goodText: tx('两人各 +2 阅历', 'Both +2 XP'),
    history: tx('驼夫和向导是商队里最懂路的人，经验多靠口耳相传。', 'Camel drivers and guides knew the road best, and most of what they knew was passed on by word of mouth.'),
  },
  {
    id: 'shiyao',
    name: tx('识药', 'Learning drugs'),
    cat: 'trait',
    legs: [],
    fromTrip: 3,
    who: ['doctor', 'interp'],
    whoAll: true,
    why: tx('安诺娑和米娑匐同在一队', 'An Nuosuo and Mi Suofu are in the team together'),
    text: tx('安诺娑一路教米娑匐认胡药和汉药的名字，米娑匐教他怎么跟药商讲价。', 'All along the road An Nuosuo teaches Mi Suofu the names of foreign and Chinese drugs, and learns how to bargain with drug sellers.'),
    good: 'xp',
    amount: 2,
    xpTo: ['interp'],
    goodText: tx('米娑匐 +2 阅历', 'Mi Suofu +2 XP'),
    history: tx('唐代胡药大量输入，《海药本草》等书记载了许多外来药物。', 'Foreign drugs poured into Tang China. Books such as the Materia Medica from Overseas list many of them.'),
  },
  {
    id: 'qiangsheng',
    name: tx('抢生意', 'Rival brokers'),
    cat: 'trait',
    legs: [],
    fromTrip: 3,
    who: ['interp', 'jade'],
    whoAll: true,
    why: tx('米娑匐和尉迟苏罗都想当中人', 'Mi Suofu and Yuchi Suluo both want to be the broker'),
    text: tx('路上遇到一笔买卖，两人都想做中人，当着买主的面争了起来，买主趁机压价。', 'Both want to broker a deal on the road and argue in front of the buyer, who uses the chance to push the price down.'),
    good: 'money',
    amount: -40,
    goodText: tx('白白让出 40 银钱', '40 silver given away for nothing'),
    history: tx('唐代交易常由牙人（中间人）撮合，牙人收取佣钱。', 'Tang deals often went through brokers, who took a commission.'),
  },
  {
    id: 'zuren',
    name: tx('族人赶羊', 'Kinsmen with sheep'),
    cat: 'trait',
    legs: [],
    fromTrip: 5,
    who: ['camel'],
    why: tx('骨咄禄的族人在附近游牧', 'Kutlug’s kin herd nearby'),
    text: tx('骨咄禄的族人正赶着羊群去市上，请他帮忙。卖完了羊，族人分了他一份。', 'Kutlug’s kin are driving sheep to market and ask him to help. When the sheep are sold they give him a share.'),
    good: 'money',
    amount: 80,
    goodText: tx('得 80 银钱', 'Get 80 silver'),
    history: tx('突厥诸部常把牛羊马匹赶到边州互市交易。', 'Turkic tribes often drove cattle, sheep and horses to border towns to trade.'),
  },
  {
    id: 'xiuyin',
    name: tx('修银器', 'A dented cup'),
    cat: 'trait',
    legs: [],
    fromTrip: 5,
    who: ['smith'],
    why: tx('何十三娘是银匠', 'He Shisanniang is a silversmith'),
    text: tx('驿站里一位官人的银酒杯摔扁了，何十三娘当场敲平打亮，官人很满意。', 'An official’s silver cup got crushed at the post station. He Shisanniang hammers it straight and polishes it on the spot, to his delight.'),
    good: 'money',
    amount: 70,
    goodText: tx('得 70 银钱', 'Get 70 silver'),
    history: tx('唐代粟特工匠擅长金银器，许多唐代金银器带有粟特风格。', 'Sogdian craftsmen in Tang China excelled in gold and silver, and much Tang silver shows Sogdian style.'),
  },
  {
    id: 'jiuzhang',
    name: tx('旧日伙长', 'The old corporal'),
    cat: 'trait',
    legs: [],
    fromTrip: 5,
    who: ['guard'],
    why: tx('张怀义当年的伙长升了镇将', 'Zhang Huaiyi’s old corporal is now a garrison commander'),
    text: tx('张怀义当年的伙长如今已是一镇之将，派了一队骑兵护送驼队过最险的一段。', 'The corporal Zhang Huaiyi once served under now commands a garrison, and sends horsemen to see the caravan through the worst stretch.'),
    good: 'convoy',
    goodText: tx('下一张坏事自动挡住', 'The next trouble is blocked by itself'),
    history: tx('唐代边镇将领多由行伍出身，安西、北庭军中尤其如此。', 'Many Tang frontier officers rose from the ranks, above all in the armies of Anxi and Beiting.'),
  },
  {
    id: 'husi',
    name: tx('胡使缺人', 'Envoys without words'),
    cat: 'trait',
    legs: [],
    fromTrip: 5,
    who: ['interp'],
    why: tx('米娑匐会说好几种话', 'Mi Suofu speaks many languages'),
    text: tx('一队西来的胡使在驿站里语言不通，馆驿官吏请米娑匐去译了一整天。', 'A group of envoys from the west can’t make themselves understood at the post station, and the staff hire Mi Suofu for a full day.'),
    good: 'money',
    amount: 90,
    goodText: tx('得 90 银钱', 'Get 90 silver'),
    history: tx('唐代各国使节往来不绝，沿途馆驿需要译语人。', 'Envoys came and went from many countries, and the post stations on the road needed interpreters.'),
  },
  {
    id: 'fosi',
    name: tx('寺院借宿', 'A monastery bed'),
    cat: 'trait',
    legs: [],
    fromTrip: 5,
    who: ['guide'],
    why: tx('白苏伐认得沿途的寺院', 'Bai Sufa knows the monasteries on the way'),
    text: tx('白苏伐带驼队住进一座他熟识的佛寺，僧人给伤者敷药，又给大家备好了干粮。', 'Bai Sufa brings the caravan to a monastery he knows well. Monks treat the wounded and pack dry food for everyone.'),
    good: 'heal',
    goodText: tx('受伤的人都好了，每人补一半技能格', 'All injuries heal, and everyone gets half their skill slots back'),
    history: tx('西域佛寺常接待往来商旅，兼有驿站的功能。', 'Buddhist monasteries on the western roads often took in merchants, much like inns.'),
  },
  {
    id: 'shiyao2',
    name: tx('疫中施药', 'Medicine in a plague'),
    cat: 'trait',
    legs: [],
    fromTrip: 5,
    who: ['doctor'],
    why: tx('安诺娑是医者', 'An Nuosuo is a healer'),
    text: tx('路过的村子正闹疫病，安诺娑留下来施药三天，学到不少当地的偏方。', 'There is plague in a village on the way. An Nuosuo stays three days giving medicine, and learns many local cures.'),
    good: 'xp',
    amount: 3,
    goodText: tx('安诺娑 +3 阅历', 'An Nuosuo +3 XP'),
    history: tx('景教徒行医施药，在唐代颇有名声。', 'Christians of the Church of the East were well known in Tang China for practising medicine.'),
  },
  {
    id: 'huangyang',
    name: tx('射黄羊', 'Gazelle hunt'),
    cat: 'trait',
    legs: [],
    fromTrip: 5,
    who: ['archer'],
    why: tx('炽俟啜是神射手', 'Chisi Chuo is a sharpshooter'),
    text: tx('炽俟啜一早骑马出去，射回两只黄羊。肉给大家吃，皮子卖给了路过的商人。', 'Chisi Chuo rides out early and brings back two gazelles. The meat feeds the team; the skins go to a passing merchant.'),
    good: 'money',
    amount: 50,
    goodText: tx('得 50 银钱', 'Get 50 silver'),
    history: tx('黄羊是西北草原和戈壁常见的猎物。', 'Gazelles were common game on the steppes and gravel deserts of the northwest.'),
  },
  {
    id: 'yushi',
    name: tx('玉石行家', 'Jade expert’s offer'),
    cat: 'trait',
    legs: [],
    fromTrip: 5,
    who: ['jade'],
    why: tx('尉迟苏罗是于阗玉匠', 'Yuchi Suluo is a jade carver from Khotan'),
    text: tx('一个识货的玉石行家听说驼队里有于阗玉匠，非要买下一驮最好的货。', 'A jade dealer hears that a Khotanese carver travels with the caravan and insists on buying one load of your best goods.'),
    good: 'buyer',
    goodText: tx('当场卖掉 1 驮，出价比终点还高一点', 'Sell 1 load on the spot, for a little more than at the end of the road'),
    history: tx('于阗玉在唐代名重一时，长安有专门的玉作坊和玉商。', 'Khotan jade was highly prized under the Tang, and Chang’an had its own jade workshops and dealers.'),
  },
  {
    // Never drawn: added on arriving at 龟兹 on the outbound journey of round trip 4.
    id: 'recruit',
    name: tx('有人想入伙', 'Someone wants to join'),
    cat: 'good',
    legs: [],
    good: 'recruit',
    text: tx('驼队在龟兹歇脚。安西都护府驻在这里，城里胡汉杂处，有两个人都想跟着驼队走。只能带一个。', 'The caravan rests in Kucha, seat of the Anxi command, where many peoples mix. Two people want to come along. You can take only one.'),
    history: tx('龟兹是安西都护府治所，四镇的兵、商、僧人和各族百姓在此往来，驼队常在这里补充人手。', 'Kucha was the seat of the Anxi Protectorate. Soldiers, merchants, monks and many peoples passed through, and caravans often hired people here.'),
  },
  {
    id: 'yushang',
    name: tx('于阗玉商', 'Khotan jade dealer'),
    cat: 'good',
    legs: [4, 5],
    fromTrip: 4,
    good: 'barter',
    offers: 'yu',
    text: tx('一个从于阗来的玉商在驿站摊开一包璞玉。他不要钱，只要货。', 'A jade dealer from Khotan opens a bundle of raw jade at the inn. He wants no silver, only goods.'),
    history: tx('于阗（今和田）产玉，自汉代起就经丝路东运中原；唐代于阗玉仍是西域贡品和商货。', 'Khotan (now Hotan) produced jade that went east along the Silk Road from Han times, and it was still tribute and merchandise under the Tang.'),
  },
  {
    id: 'naosha',
    name: tx('龟兹硇砂', 'Kucha sal ammoniac'),
    cat: 'good',
    legs: [3, 4],
    fromTrip: 4,
    good: 'barter',
    offers: 'nao',
    text: tx('龟兹城外的山民背来几袋硇砂，想换些路上用得着的东西。', 'Mountain people from outside Kucha bring bags of sal ammoniac and want things they can use in exchange.'),
    history: tx('龟兹一带的山中出产硇砂；吐鲁番出土的天宝二年（743）交河郡市估案里列有硇砂的市价。', 'Sal ammoniac came from the mountains near Kucha. A price list of 743 from Jiaohe, found at Turfan, gives its market price.'),
  },
  {
    id: 'luxiang',
    name: tx('财露了白', 'Showing your wealth'),
    cat: 'bandit',
    legs: [],
    lux: true,
    text: tx('客栈里有人瞧见了驮子里的贵货。第二天，几个骑马的人远远地跟了上来。', 'Someone at the inn saw the fine goods in your packs. Next day a few riders follow at a distance.'),
    loss: { lux: 1, hurt: 1 },
    history: tx('吐鲁番出土的曹禄山诉李绍谨案卷（约 670 年）：粟特商人曹炎延带着二百七十五匹绢去弓月城，从此在路上没了音信。', 'A legal case found at Turfan (about 670): the Sogdian merchant Cao Yanyan set out for Gongyue with 275 bolts of silk and was never heard from again.'),
  },
  {
    id: 'yanhuo',
    name: tx('关吏验货', 'Goods inspection'),
    cat: 'official',
    legs: [],
    lux: true,
    text: tx('守捉的官吏打开驮子，一眼看见贵货，说这得另外抽分。', 'The post officer opens a pack, sees the fine goods at once, and says those pay extra.'),
    loss: { money: 80 },
    history: tx('唐代过所要写明随行的人、牲口和货物，沿途关津、守捉逐一勘验，石染典过所上就留着各地官吏的签押。', 'A Tang travel pass listed the people, animals and goods, and every pass and post checked it. Shi Randian’s pass still carries the officers’ signatures.'),
  },
  {
    id: 'mazei',
    name: tx('碛（qì）中马贼', 'Desert horse thieves'),
    cat: 'bandit',
    legs: [3, 5],
    text: tx('沙梁后面冲出一伙骑马的人，脸蒙着布，直奔驮子。', 'Riders with covered faces burst out from behind a dune, straight for the packs.'),
    loss: { cargo: 2, money: 30 },
    history: tx('敦煌莫高窟第 420 窟壁画画有商队遇盗的场面。', 'A mural in Mogao Cave 420 at Dunhuang shows merchants meeting robbers.'),
  },
  {
    id: 'tubo',
    name: tx('吐蕃游骑', 'Tibetan raiders'),
    cat: 'bandit',
    legs: [2],
    text: tx('祁连山口下来一队吐蕃游骑，在河西道上截住了驼队。', 'A troop of Tibetan raiders comes down from a pass in the Qilian Mountains and cuts off the caravan.'),
    loss: { cargo: 2, hurt: 1 },
    history: tx('727 年吐蕃攻陷瓜州，此后常从祁连山南侵扰河西。', 'In 727 the Tibetans took Guazhou, and afterwards often raided Hexi from south of the Qilian Mountains.'),
  },
  {
    id: 'tuqishi',
    name: tx('突骑施抄掠', 'Türgesh raid'),
    cat: 'bandit',
    legs: [4, 6],
    text: tx('突骑施的骑兵从天山北面过来，见商队就要「借」货。', 'Türgesh horsemen come over from north of the Tianshan. When they see a caravan they “borrow” goods.'),
    loss: { cargo: 2, money: 40 },
    history: tx('突骑施可汗苏禄在 720—730 年代多次抄掠安西四镇。', 'The Türgesh khagan Suluk raided the Four Garrisons of Anxi many times in the 720s and 730s.'),
  },
  {
    id: 'dashi',
    name: tx('大食兵乱', 'Arab war'),
    cat: 'bandit',
    legs: [6],
    text: tx('撒马尔罕城外大食兵和粟特人又打起来了，溃兵在路上见什么抢什么。', 'Arabs and Sogdians are fighting again outside Samarkand, and fleeing soldiers grab whatever they see.'),
    loss: { cargo: 2, hurt: 1 },
    history: tx('撒马尔罕 712 年被大食占据；731 年突骑施与大食在城外隘口激战。', 'The Arabs took Samarkand in 712. In 731 the Türgesh and the Arabs fought hard in a pass outside the city.'),
  },
  {
    id: 'guosuo',
    name: tx('关津勘过所', 'Papers at the pass'),
    cat: 'official',
    legs: [1, 2, 3, 4],
    text: tx('关上的守捉官一页页翻过所，说人数、驮数和文书对不上。', 'The officer turns every page of your travel pass and says people, loads and paper don’t match.'),
    loss: { money: 30 },
    history: tx('吐鲁番出土开元二十年（732）石染典过所，沿途各关逐一查验盖印。', 'Shi Randian’s travel pass of 732, found at Turfan, was checked and stamped at each pass on the way.'),
  },
  {
    id: 'zhengdiao',
    name: tx('镇戍征调', 'Garrison levy'),
    cat: 'official',
    legs: [4, 5],
    text: tx('镇上军粮不够，镇将要征用驮畜运粮。', 'The garrison is short of food, and the commander wants your animals to haul grain.'),
    loss: { cargo: 2 },
    history: tx('安西驻军常就地征用商旅的牲畜和物资。', 'The troops in Anxi often requisitioned merchants’ animals and supplies.'),
  },
  {
    id: 'shabao',
    name: tx('黑风沙暴', 'Black sandstorm'),
    cat: 'weather',
    legs: [2, 3, 5],
    text: tx('天边一道黄墙压过来，骆驼先伏地埋下了鼻子。', 'A yellow wall rolls in from the horizon. The camels are first to lie down and bury their noses.'),
    loss: { cargo: 2, hurt: 1 },
    history: tx('《北史·西域传》说大碛中热风将至，只有老驼知道，会鸣叫聚立、把口鼻埋进沙里。', 'The History of the Northern Dynasties says that only old camels know when the hot wind is coming: they cry out, crowd together and bury their mouths in the sand.'),
  },
  {
    id: 'milu',
    name: tx('迷路蜃景', 'Mirage'),
    cat: 'weather',
    legs: [3],
    text: tx('远处明明有水有树，走了一天还是沙。路标的骨堆也找不到了。', 'There was clearly water and trees ahead, but after a day’s march it is still sand. The bone heaps that mark the road are gone too.'),
    loss: { money: 30 },
    history: tx('玄奘过莫贺延碛时失手打翻水囊，又迷了路，四天五夜没有水。', 'Crossing the Moheyan Desert, the monk Xuanzang spilled his waterskin and lost his way: four days and five nights without water.'),
  },
  {
    id: 'refeng',
    name: tx('火州热风', 'Fire Prefecture heat'),
    cat: 'weather',
    legs: [4],
    text: tx('高昌城外热得像炉子，正午走不了路，有人中了暑。', 'Outside Gaochang it is hot as an oven. No one can walk at noon, and someone gets heatstroke.'),
    loss: { hurt: 1 },
    history: tx('高昌（西州）夏天极热，古称火州。', 'Gaochang (Xizhou) is so hot in summer it was called the Fire Prefecture.'),
  },
  {
    id: 'chunhong',
    name: tx('雪水春洪', 'Snowmelt flood'),
    cat: 'weather',
    legs: [1, 2],
    text: tx('祁连山的雪化了，河水一夜暴涨，桥被冲断，只能等。', 'Snow melts in the Qilian Mountains. Overnight the river rises and breaks the bridge. All you can do is wait.'),
    loss: { money: 20 },
    history: tx('河西诸河都靠祁连雪水，春夏常暴涨。', 'The rivers of Hexi live on Qilian snowmelt and often flood in spring and summer.'),
  },
  {
    id: 'daxue',
    name: tx('大雪封山', 'Snowbound pass'),
    cat: 'weather',
    legs: [6],
    text: tx('葱岭上的雪一夜没过膝盖，有骆驼滑下了山崖。', 'On the Pamirs the snow is over your knees by morning, and a camel has slid down the cliff.'),
    loss: { cargo: 3, hurt: 1 },
    history: tx('葱岭终年积雪，玄奘说这里「冰雪所聚」。', 'The Pamirs keep snow all year. Xuanzang called them a place “where ice and snow gather”.'),
  },
  {
    id: 'toutong',
    name: tx('头痛山', 'Headache Mountain'),
    cat: 'disease',
    legs: [6],
    text: tx('越往上走人越喘，头痛欲裂，有人吐得站不起来。', 'The higher you climb the harder it is to breathe. Heads pound, and some vomit until they can’t stand.'),
    loss: { hurt: 2 },
    history: tx('《汉书·西域传》记葱岭路上有大头痛、小头痛之山，就是高山病。', 'The Book of Han names a Great and a Little Headache Mountain on the Pamir road. This was altitude sickness.'),
  },
  {
    id: 'liji',
    name: tx('痢疾', 'Dysentery'),
    cat: 'disease',
    legs: [4, 5],
    text: tx('喝了绿洲边上的死水，好几个人拉得脱了形。', 'People drank still water at the edge of an oasis, and several are worn to skin and bone.'),
    loss: { hurt: 2 },
    history: tx('沿途绿洲水源不洁，行旅多病。', 'Oasis water was often foul, and many travellers fell ill.'),
  },
  {
    id: 'tuojie',
    name: tx('驼疥', 'Camel mange'),
    cat: 'disease',
    legs: [2, 5],
    text: tx('几峰骆驼掉毛生疮，驮子压上去就跪下不起。', 'Several camels lose their hair and break out in sores. They kneel under the packs and won’t get up.'),
    loss: { cargo: 2 },
    history: tx('骆驼疥癣是商队常见的畜病。', 'Mange was a common disease of caravan camels.'),
  },
  {
    id: 'jieban',
    name: tx('结伴同行', 'Travelling together'),
    cat: 'good',
    legs: [],
    text: tx('路上遇见一支同去的胡商驼队，两队合成一队走。', 'You meet a foreign caravan going the same way, and the two become one.'),
    good: 'convoy',
    goodText: tx('下一张坏事自动挡住', 'The next trouble is blocked by itself'),
    history: tx('商队常结伴过碛，人多才敢走。', 'Caravans often crossed the desert together; there was safety in numbers.'),
  },
  {
    id: 'qiuci-home',
    name: tx('龟兹故里', 'Home in Kucha'),
    cat: 'trait',
    legs: [4, 5],
    who: ['guide'],
    why: tx('白苏伐是龟兹人，家里供养过石窟', 'Bai Sufa is from Kucha, and his family sponsored caves'),
    text: tx('白苏伐带驼队住进他家供养的石窟寺，僧人煎了药汤，还帮着补好了鞍子。', 'Bai Sufa brings you to the cave monastery his family supports. The monks brew medicine and help mend the saddles.'),
    good: 'heal',
    goodText: tx('受伤的人都好了，每人补一半技能格', 'All injuries heal, and everyone gets half their skill slots back'),
    history: tx('白（帛）是龟兹王族之姓；克孜尔等石窟多由当地贵族供养。', 'Bai was the name of the royal house of Kucha. Kizil and other caves were mostly paid for by local nobles.'),
  },
  {
    id: 'saixian',
    name: tx('赛祆（xiān）神', 'Fire temple festival'),
    cat: 'trait',
    legs: [2, 3, 6],
    who: ['smith', 'interp'],
    why: tx('队里有祆教徒，被请进祆祠', 'Zoroastrians in the team are invited to the temple'),
    text: tx('粟特聚落正在祆祠赛神，烧火、奏乐、跳胡旋。同乡拉着你们入席，席上谈好了几笔买卖。', 'The Sogdians are honouring their god with fire, music and the whirling dance. Your countrymen pull you in to the feast, and deals are made at the table.'),
    good: 'festival',
    goodText: tx('这一趟终点卖价 +10%', 'Sale prices +10% at the end of this journey'),
    history: tx('敦煌、西州等地的粟特聚落都有祆祠，定期赛神。', 'Sogdian communities in Dunhuang, Xizhou and elsewhere had fire temples with regular festivals.'),
  },
  {
    id: 'tujue-yu',
    name: tx('帐篷里的生意', 'Business in a tent'),
    cat: 'trait',
    legs: [3, 4, 6],
    who: ['camel', 'interp'],
    why: tx('队里有人会说突厥话', 'Someone in the team speaks Turkic'),
    text: tx('路边是突厥牧民的帐篷。用突厥话一攀谈，牧民拿马和皮子换了你一驮货，价钱公道。', 'Turkic herders have pitched tents by the road. After a chat in Turkic they give horses and hides for one load of your goods, at a fair price.'),
    good: 'buyer',
    goodText: tx('当场卖掉 1 驮，出价比终点还高一点', 'Sell 1 load on the spot, for a little more than at the end of the road'),
    history: tx('突厥语是草原和西域通行的语言，粟特商人多兼通。', 'Turkic was a common tongue of the steppe and the western lands, and many Sogdian merchants spoke it.'),
  },
  {
    id: 'jiubu',
    name: tx('安西旧部', 'Anxi comrades'),
    cat: 'trait',
    legs: [4, 5],
    who: ['guard'],
    why: tx('张怀义在安西当过兵', 'Zhang Huaiyi was a soldier in Anxi'),
    text: tx('镇上的戍卒认出了张怀义，是他当年的伙长。几个老兵答应护送一程。', 'A soldier at the garrison knows Zhang Huaiyi: it is his old corporal. A few veterans agree to see you along the way.'),
    good: 'convoy',
    goodText: tx('下一张坏事自动挡住', 'The next trouble is blocked by itself'),
    history: tx('开元年间安西四镇常驻数万唐军。', 'In the Kaiyuan era tens of thousands of Tang soldiers were stationed in the Four Garrisons of Anxi.'),
  },
  {
    id: 'zhenjin',
    name: tx('景医诊金', 'Doctor’s fee'),
    cat: 'trait',
    legs: [1, 2, 6],
    who: ['doctor'],
    why: tx('安诺娑是有名的景教医者', 'An Nuosuo is a well-known Christian physician'),
    text: tx('城里一位贵人久病不愈，听说驼队里有波斯来的医僧，派人来请。', 'A great man in town has long been ill. He hears there is a monk-physician from Persia in the caravan and sends for him.'),
    good: 'money',
    amount: 60,
    goodText: tx('诊金 60 银钱', 'Fee: 60 silver'),
    history: tx('唐代长安有波斯寺（景教寺院），景教徒中多有以医术闻名者。', 'Tang Chang’an had a Persian Temple (a Church of the East monastery), and some of its Christians were known as doctors.'),
  },
  {
    id: 'baie',
    name: tx('白额认路', 'White Brow knows the way'),
    cat: 'trait',
    legs: [3],
    who: ['camel'],
    why: tx('骨咄禄的头驼白额走过这片碛', 'Kutlug’s lead camel White Brow has crossed this desert'),
    text: tx('风沙把路标埋了，头驼白额却自己拐向一条旧道，半天后找到了水井。', 'Sand has buried the road marks, but White Brow turns onto an old track by itself. Half a day later there is a well.'),
    good: 'convoy',
    goodText: tx('下一张坏事自动挡住', 'The next trouble is blocked by itself'),
    history: tx('老驼识途、能嗅到水源，是行碛的经验。', 'Desert travellers knew that old camels remember the road and can smell water.'),
  },
  {
    id: 'junji',
    name: tx('军籍旧案', 'Old army papers'),
    cat: 'trait',
    legs: [1, 2],
    who: ['guard'],
    why: tx('张怀义是退伍的镇兵', 'Zhang Huaiyi is a discharged soldier'),
    text: tx('关吏翻出张怀义的军籍，说他的放还文书少一个印，要罚钱才放行。', 'The pass officer digs out Zhang Huaiyi’s army record, says his discharge lacks a stamp, and wants a fine.'),
    good: 'money',
    amount: -25,
    goodText: tx('罚 25 银钱', 'Fined 25 silver'),
    history: tx('唐代士兵退役要有放还文书，过关时要查验。', 'Tang soldiers needed discharge papers, which were checked at the passes.'),
  },
  {
    id: 'langqun',
    name: tx('狼群夜袭', 'Wolves at night'),
    cat: 'bandit',
    legs: [2, 6],
    fromTrip: 4,
    text: tx('半夜狼群摸进营地，咬伤了守夜的人，惊散的骆驼跑丢了驮子。', 'Wolves creep into camp at midnight and bite the watchman. Frightened camels run off and lose their packs.'),
    loss: { cargo: 1, hurt: 1 },
    history: tx('河西走廊和天山、葱岭一带自古多狼，行旅夜宿要轮流守夜。', 'There were always wolves along the Hexi Corridor, the Tianshan and the Pamirs, and travellers took turns on watch.'),
  },
  {
    id: 'tutun',
    name: tx('吐屯收税', 'The tudun’s toll'),
    cat: 'official',
    legs: [4, 6],
    fromTrip: 4,
    text: tx('路过突厥部落的牧地，可汗派驻的「吐屯」拦住驼队，按驮收过路税。', 'On a Turkic tribe’s pasture the khagan’s “tudun” stops the caravan and takes a toll on every load.'),
    loss: { money: 50 },
    history: tx('西突厥在所控的绿洲城邦设「吐屯」监督征税，唐初玄奘西行时就见过。', 'The Western Turks put a “tudun” in the oasis cities they controlled to oversee taxes. Xuanzang met them on his way west.'),
  },
  {
    id: 'fengsui',
    name: tx('烽燧盘问', 'Questioned at the beacon'),
    cat: 'official',
    legs: [2, 3],
    fromTrip: 4,
    text: tx('天黑走近烽燧，被戍卒当成贼人，扣下盘问了一夜，还得打点。', 'Coming near a beacon tower after dark, you are taken for thieves, held overnight and questioned, and must pay to go.'),
    loss: { money: 30 },
    history: tx('唐代河西、伊西一带烽燧相望，烽卒负责盘查过往行人。', 'Beacon towers stood within sight of each other across Hexi and beyond, and their guards checked everyone who passed.'),
  },
  {
    id: 'ganquan',
    name: tx('泉眼干了', 'The spring is dry'),
    cat: 'weather',
    legs: [3],
    text: tx('碛中的泉眼干了，只好绕远路找水，有人渴得昏了过去。', 'The desert spring has dried up. You go the long way round to find water, and someone faints from thirst.'),
    loss: { hurt: 1, money: 20 },
    history: tx('莫贺延碛「上无飞鸟，下无走兽，复无水草」，玄奘过此几乎渴死。', 'Of the Moheyan Desert it was said: “no birds above, no beasts below, no water, no grass”. Xuanzang nearly died of thirst here.'),
  },
  {
    id: 'douchuang',
    name: tx('豌豆疮', 'Pea pox'),
    cat: 'disease',
    legs: [1, 2],
    text: tx('凉州城里正闹豌豆疮，驼队里有人发起高热，身上起了疹子。', 'There is pea pox in Liangzhou. Someone in the caravan has a high fever and a rash.'),
    loss: { hurt: 2 },
    history: tx('天花在晋唐医书里叫「豌豆疮」，常随商旅和军队传开。', 'Old Chinese medical books call smallpox “pea sores”. It often spread with merchants and armies.'),
  },
  {
    id: 'shiguo',
    name: tx('石国兵乱', 'War in Chach'),
    cat: 'bandit',
    legs: [6],
    fromTrip: 7,
    text: tx('石国和拔汗那打了起来，溃兵沿着商路抢劫过往驼队。', 'Chach and Ferghana are at war, and fleeing soldiers rob caravans along the trade road.'),
    loss: { cargo: 2 },
    history: tx('天宝年间石国与拔汗那交恶，唐朝站在拔汗那一边，后来高仙芝出兵讨伐石国。', 'In the Tianbao era Chach (Tashkent) and Ferghana fell out. The Tang took Ferghana’s side, and later Gao Xianzhi marched on Chach.'),
  },
  {
    id: 'guanyi',
    name: tx('馆驿歇脚', 'Rest at the post station'),
    cat: 'good',
    legs: [1, 2],
    text: tx('过所齐全，驿长让驼队在馆驿歇了两天，伤者也养好了。', 'Your papers are in order, so the station master lets you rest two days, and the injured recover.'),
    good: 'heal',
    goodText: tx('受伤的人都好了，每人补一半技能格', 'All injuries heal, and everyone gets half their skill slots back'),
    history: tx('唐代大约三十里设一驿，持公验、过所的行人可以投宿。', 'There was a Tang post station about every thirty li. Travellers with proper papers could stay the night.'),
  },
  {
    id: 'putaojiu',
    name: tx('高昌葡萄酒', 'Gaochang wine'),
    cat: 'good',
    legs: [4],
    text: tx('西州的葡萄熟了，主人家请喝新酿的葡萄酒，又托你捎几坛去龟兹，付了脚钱。', 'The grapes are ripe in Xizhou. Your host pours the new wine, and pays you to carry a few jars to Kucha.'),
    good: 'money',
    amount: 60,
    goodText: tx('得 60 银钱', 'Get 60 silver'),
    history: tx('唐太宗平高昌后，从那里得了马乳葡萄和酿酒法，长安才有了葡萄酒。', 'After Emperor Taizong conquered Gaochang he brought back its mare-teat grapes and its way of making wine, and Chang’an had grape wine at last.'),
  },
  {
    id: 'huxuan',
    name: tx('胡旋舞', 'Whirling dance'),
    cat: 'good',
    legs: [6],
    text: tx('撒马尔罕城外有人跳起胡旋舞，围看的商人兴致正高，谈起生意格外大方。', 'Outside Samarkand people are dancing the Sogdian whirl. The merchants watching are in high spirits and generous in business.'),
    good: 'festival',
    goodText: tx('这一程到站卖价 +10%', 'Sale prices +10% at the end of this journey'),
    history: tx('康国、史国等粟特城邦多次向唐朝进献胡旋女，胡旋舞在长安风靡一时。', 'Kang, Shi and other Sogdian cities often sent whirling dancers to the Tang court, and the dance became the rage in Chang’an.'),
  },
  {
    id: 'chiling',
    name: tx('赤岭互市', 'Chiling market'),
    cat: 'good',
    legs: [1, 2],
    onTrip: 1,
    text: tx('唐蕃在赤岭开了互市，吐蕃商人拿麝香、牦牛来换丝绢，路上就有人抢着买你的货。', 'Tang and Tibet have opened a market at Chiling. Tibetans bring musk and yaks for silk, and compete for your goods on the road.'),
    good: 'buyer',
    goodText: tx('当场卖掉 1 驮，出价比终点还高一点', 'Sell 1 load on the spot, for a little more than at the end of the road'),
    history: tx('开元二十一年（733）唐蕃在赤岭立碑分界，随后在赤岭、甘松岭开设互市。', 'In 733 Tang and Tibet set up a boundary stone at Chiling, and then opened markets at Chiling and Gansong Pass.'),
  },
  {
    id: 'kuisan',
    name: tx('粟特溃兵', 'Stragglers in Sogdiana'),
    cat: 'bandit',
    legs: [6],
    onTrip: 6,
    text: tx('撒马尔罕城外到处是大食和突骑施打仗留下的溃兵，三五成群拦路。', 'The Arabs and the Türgesh have been fighting, and stragglers in small bands block the roads around Samarkand.'),
    loss: { cargo: 2 },
    history: tx('开元十九年（731）大食与突骑施在撒马尔罕附近的隘口激战，双方死伤惨重。', 'In 731 Arabs and Türgesh fought in a pass near Samarkand, with terrible losses on both sides.'),
  },
  {
    id: 'beiting',
    name: tx('北庭被围', 'Beiting under siege'),
    cat: 'bandit',
    legs: [3, 4],
    onTrip: 4,
    text: tx('突骑施骑兵围了北庭，往西州的路上到处是抄掠的游骑。', 'Türgesh cavalry surround Beiting, and raiders are everywhere on the road to Xizhou.'),
    loss: { cargo: 2, hurt: 1 },
    history: tx('开元二十三年（735）突骑施进攻北庭，被唐军击退。', 'In 735 the Türgesh attacked Beiting and were driven off by the Tang army.'),
  },
  {
    id: 'chishu',
    name: tx('敕书西去', 'Letters going west'),
    cat: 'good',
    legs: [1, 2],
    onTrip: 4,
    text: tx('朝廷发敕书责问突骑施，驿骑一路西去，驼队跟着官差走了一程。', 'The court sends an edict reproaching the Türgesh. You travel a while with the imperial couriers.'),
    good: 'convoy',
    goodText: tx('下一张坏事有官差护着', 'The couriers protect you from the next trouble'),
    history: tx('张九龄为玄宗起草的《敕突骑施毗伽可汗书》至今收在《曲江集》里。', 'The “Edict to the Türgesh Bilge Khagan”, drafted by Zhang Jiuling for Emperor Xuanzong, survives in his collected works.'),
  },
  {
    id: 'cuixiyi',
    name: tx('吐蕃报复', 'Tibetan revenge'),
    cat: 'bandit',
    legs: [2],
    onTrip: 5,
    text: tx('河西唐军偷袭了青海的吐蕃营，吐蕃骑兵出来报复，正撞上驼队。', 'Hexi troops have surprised a Tibetan camp by Lake Qinghai. Tibetan riders come out for revenge and run into you.'),
    loss: { cargo: 2, hurt: 1 },
    history: tx('开元二十五年（737）河西节度使崔希逸袭破吐蕃于青海西，唐蕃和约破裂。', 'In 737 Cui Xiyi, governor of Hexi, defeated the Tibetans west of Qinghai, and the peace was broken.'),
  },
  {
    id: 'jieyan',
    name: tx('河西戒严', 'Hexi on alert'),
    cat: 'official',
    legs: [1, 2, 3],
    onTrip: 5,
    text: tx('河西戒严，每过一关都要重验过所，耽搁的日子全得花钱打点。', 'Hexi is on alert. Papers are checked again at each pass, and every day of delay costs you bribes.'),
    loss: { money: 60 },
    history: tx('唐蕃开战后，河西诸关对往来商旅盘查极严。', 'Once war with Tibet began, the passes of Hexi searched merchants very strictly.'),
  },
  {
    id: 'gaijiayun',
    name: tx('随军西进', 'West with the army'),
    cat: 'good',
    legs: [4, 5],
    onTrip: 6,
    text: tx('碛西节度使盖嘉运的大军西进碎叶，驼队跟在军队后面，一路太平。', 'Gai Jiayun’s great army marches on Suyab. The caravan follows behind, safe all the way.'),
    good: 'convoy',
    goodText: tx('下一张坏事有大军挡着', 'The army blocks the next trouble'),
    history: tx('开元二十七年（739）盖嘉运攻破碎叶，擒突骑施可汗吐火仙。', 'In 739 Gai Jiayun took Suyab and captured the Türgesh khagan Tuhuoxian.'),
  },
  {
    id: 'huanghei',
    name: tx('黄黑二姓', 'Yellow against Black'),
    cat: 'bandit',
    legs: [4, 5, 6],
    onTrip: 6,
    text: tx('突骑施黄姓、黑姓两部互相攻杀，散兵见了驼队就抢。', 'The Yellow and Black Türgesh are killing each other, and scattered riders rob any caravan they see.'),
    loss: { cargo: 2 },
    history: tx('苏禄死后，突骑施分裂为黄姓、黑姓两部，互相攻战多年。', 'After Suluk’s death the Türgesh split into the Yellow and the Black, who fought for years.'),
  },
  {
    id: 'jincheng',
    name: tx('告丧使团', 'Mourning envoys'),
    cat: 'good',
    legs: [1, 2],
    onTrip: 2,
    text: tx('吐蕃使者来长安报金城公主去世，驼队和使团同行，游骑不敢来犯。', 'Tibetan envoys ride to Chang’an to announce Princess Jincheng’s death. You travel with them, and raiders stay away.'),
    good: 'convoy',
    goodText: tx('下一张坏事有使团护着', 'The embassy protects you from the next trouble'),
    history: tx('金城公主嫁吐蕃赞普三十年，开元末年去世，吐蕃遣使来唐告丧。', 'Princess Jincheng was married to the Tibetan emperor for thirty years. When she died, near the end of Kaiyuan, Tibet sent envoys with the news.'),
  },
  {
    id: 'shulefair',
    name: tx('疏勒大市', 'Great market in Shule'),
    cat: 'good',
    legs: [5, 6],
    onTrip: 2,
    text: tx('碎叶平定，疏勒市上胡商云集，货一亮出来就有人抢。', 'Suyab is at peace, and foreign merchants crowd the market in Shule. Your goods are snapped up as soon as you show them.'),
    good: 'buyer',
    goodText: tx('当场卖掉 1 驮，出价比终点还高一点', 'Sell 1 load on the spot, for a little more than at the end of the road'),
    history: tx('唐平碎叶后，安西四镇商路一度通畅。', 'After the Tang took Suyab, trade flowed freely through the Four Garrisons for a time.'),
  },
  {
    id: 'guangyuntan',
    name: tx('广运潭盛会', 'Guangyun Pool fair'),
    cat: 'good',
    legs: [1, 2],
    onTrip: 3,
    text: tx('韦坚在长安城东开了广运潭，各地货船摆满土产，城里人人都想买新奇货。', 'Wei Jian has opened Guangyun Pool east of Chang’an. Boats from every region pile up their products, and all the city wants something new.'),
    good: 'festival',
    goodText: tx('这一程到站卖价 +10%', 'Sale prices +10% at the end of this journey'),
    history: tx('天宝二载（743）韦坚开广运潭，玄宗登楼观看各郡进献的船货。', 'In 743 Wei Jian opened Guangyun Pool, and Emperor Xuanzong watched from a tower as each region’s goods sailed past.'),
  },
  {
    id: 'zashui',
    name: tx('新税名目', 'New taxes'),
    cat: 'official',
    legs: [1, 2, 3],
    onTrip: 3,
    text: tx('新设的税目一样接一样，关吏照单收钱。', 'One new tax follows another, and the pass officers collect them all.'),
    loss: { money: 50 },
    history: tx('天宝初年朝廷用度日增，各地加征杂税。', 'Early in the Tianbao era the court spent more each year, and extra taxes were raised everywhere.'),
  },
  {
    id: 'cefeng',
    name: tx('册封使者', 'Investiture envoys'),
    cat: 'good',
    legs: [5, 6],
    onTrip: 7,
    text: tx('唐朝册封康国王的使者也在路上，驼队跟着册使走，沿途城主都来迎接。', 'The Tang envoys who will confirm the king of Kang are on the road. You travel with them, and city lords come out to greet you.'),
    good: 'convoy',
    goodText: tx('下一张坏事有册使护着', 'The envoys protect you from the next trouble'),
    history: tx('天宝三载（744）唐册封康国王咄曷为钦化王。', 'In 744 the Tang gave Duohe, king of Kang, the title King Qinhua.'),
  },
  {
    id: 'huihe',
    name: tx('回纥使团', 'Uyghur embassy'),
    cat: 'good',
    legs: [3, 4],
    onTrip: 7,
    text: tx('新立的回纥可汗派使团去长安，使团里的人看中了你的货。', 'The new Uyghur khagan sends an embassy to Chang’an, and its members like the look of your goods.'),
    good: 'buyer',
    goodText: tx('当场卖掉 1 驮，出价比终点还高一点', 'Sell 1 load on the spot, for a little more than at the end of the road'),
    history: tx('天宝三载（744）回纥骨力裴罗受唐册封为怀仁可汗。', 'In 744 the Tang recognised the Uyghur leader Kutlug Bilge Köl as Khagan Huairen.'),
  },
  {
    id: 'daoge',
    name: tx('葛逻禄倒戈', 'The Karluks change sides'),
    cat: 'bandit',
    legs: [5, 6],
    onTrip: 8,
    text: tx('消息传来：葛逻禄临阵倒戈，唐军在怛罗斯大败。葛逻禄骑兵顺路劫掠。', 'News comes: the Karluks changed sides in mid-battle and the Tang army was crushed at Talas. Karluk riders plunder on their way.'),
    loss: { cargo: 2, hurt: 1 },
    history: tx('天宝十载（751）怛罗斯之战，葛逻禄部临阵倒戈，唐军大败。', 'At the Battle of Talas in 751 the Karluks changed sides and the Tang army was badly defeated.'),
  },
  {
    id: 'zhifang',
    name: tx('撒马尔罕纸坊', 'Paper mill in Samarkand'),
    cat: 'good',
    legs: [6],
    onTrip: 8,
    text: tx('撒马尔罕新开了纸坊，听说是唐军俘虏教的手艺，纸价便宜，捎一些路上就能转手。', 'A new paper mill in Samarkand is said to have learned its craft from Tang prisoners. Paper is cheap; you take some and resell it on the road.'),
    good: 'money',
    amount: 80,
    goodText: tx('得 80 银钱', 'Get 80 silver'),
    history: tx('传说怛罗斯之战后被俘的唐朝工匠把造纸术带到撒马尔罕（此说有争议）；被俘的杜环后来写了《经行记》。', 'Tradition says Tang craftsmen captured at Talas brought papermaking to Samarkand (this is disputed). Du Huan, one of the prisoners, later wrote a book about his travels.'),
  },
  {
    id: 'hushang',
    name: tx('胡商问价', 'A buyer on the road'),
    cat: 'good',
    legs: [],
    text: tx('一位赶路的胡商看中了你的货，当场出了个好价。', 'A travelling merchant likes your goods and offers a fine price on the spot.'),
    good: 'buyer',
    goodText: tx('当场卖掉 1 驮，出价比终点还高一点', 'Sell 1 load on the spot, for a little more than at the end of the road'),
    history: tx('路上互市，见货就买卖。', 'People traded wherever they met on the road.'),
  },
];

export type GoodId = 'juan' | 'jin' | 'she' | 'pao' | 'yin' | 'boli' | 'jiao' | 'sese' | 'yu' | 'nao' | 'ci' | 'jing' | 'ma' | 'di' | 'gong';

export interface Good {
  id: GoodId;
  /** Shown before the name wherever goods are listed. */
  emoji: string;
  name: string;
  /** Where it is bought. */
  /** Where it is bought; 'road' goods are only got by barter on the way and sell at either end. */
  from: 'changan' | 'samarkand' | 'road';
  buy: number;
  sell: number;
  note: string;
  /** Luxury: high profit per load, but carrying it can draw extra 招眼 cards. */
  lux?: boolean;
  /** When nobody blocks a card of this kind, one load of this good is spent instead. */
  use?: BlockCategory;
  useText?: string;
  /** On sale only from this round trip on. */
  fromTrip?: number;
  /** Breaks first: any lost load is taken from this good before others. */
  fragile?: boolean;
  /** Carried for someone else: not sold in shops, not for sale or barter, lost first. */
  tribute?: boolean;
  /** Sells for more when a Buddhist is in the caravan. */
  buddhist?: number;
  /** Walks by itself: takes no load slot, at most this many, and one dies on each unblocked weather or disease card. */
  horse?: number;
  /** Special rule in words, for the load page. */
  special?: string;
}

/** Buddhists in the caravan, for scriptures. */
export const BUDDHISTS: PersonId[] = ['guide', 'jade'];

export const GOODS: Good[] = [
  {
    id: 'juan',
    emoji: '🧵',
    name: tx('绢', 'Silk'),
    from: 'changan',
    buy: 30,
    sell: 75,
    use: 'official',
    useText: tx('没人挡官府时，交 1 驮绢抵掉', 'If no one blocks officials, 1 load of silk pays them off'),
    note: tx('平纹素绢，唐人也拿它当钱用，交税、付工钱都行。', 'Plain silk. The Tang used it as money too, for taxes and wages.'),
  },
  {
    id: 'she',
    emoji: '🦌',
    name: tx('麝香', 'Musk'),
    from: 'changan',
    buy: 70,
    sell: 160,
    use: 'disease',
    useText: tx('没人挡疾病时，用 1 驮当药，没人受伤', 'If no one blocks disease, 1 load serves as medicine and no one is hurt'),
    note: tx('轻而贵，远销波斯、大食，本身也是一味药。', 'Light and costly, sold as far as Persia and the Arab lands. Also a medicine.'),
  },
  { id: 'jin', emoji: '🧣', name: tx('蜀锦', 'Shu brocade'), from: 'changan', buy: 110, sell: 230, note: tx('成都织的彩锦，西方贵人最爱。', 'Coloured brocade from Chengdu, a favourite of the great in the west.') },
  { id: 'pao', emoji: '👘', name: tx('织成锦袍', 'Tapestry robe'), from: 'changan', buy: 300, sell: 600, lux: true, note: tx('整幅织出花样的锦袍，一件抵几十匹绢，只有王公穿得起。', 'A robe woven with its pattern in one piece, worth dozens of bolts of silk. Only princes can afford it.') },
  {
    id: 'jiao',
    emoji: '🧂',
    name: tx('胡椒', 'Pepper'),
    from: 'samarkand',
    buy: 35,
    sell: 85,
    use: 'disease',
    useText: tx('没人挡疾病时，用 1 驮入药，没人受伤', 'If no one blocks disease, 1 load goes into medicine and no one is hurt'),
    note: tx('从天竺转来，长安贵人厨房必备，医书里也拿它治寒症。', 'From India. A must in rich kitchens of Chang’an, and used against chills in medical books.'),
  },
  { id: 'boli', emoji: '🥃', name: tx('玻璃器', 'Glassware'), from: 'samarkand', buy: 60, sell: 135, note: tx('萨珊风格的玻璃碗，唐人叫琉璃。', 'Glass bowls in Sasanian style.') },
  {
    id: 'yin',
    emoji: '🥄',
    name: tx('银器', 'Silverware'),
    from: 'samarkand',
    buy: 100,
    sell: 210,
    use: 'official',
    useText: tx('没人挡官府时，送 1 驮给官吏了事', 'If no one blocks officials, 1 load as a gift settles it'),
    note: tx('粟特银匠打的杯盘，长安贵人宴席上常见，也是送礼的硬通货。', 'Cups and plates by Sogdian silversmiths, common at Chang’an banquets and a gift that always works.'),
  },
  { id: 'sese', emoji: '💎', name: tx('瑟瑟', 'Sese gems'), from: 'samarkand', buy: 260, sell: 540, lux: true, note: tx('青金石一类的蓝宝石，唐人叫瑟瑟，贵人拿来镶带銙和发簪。', 'A deep blue stone, perhaps lapis lazuli, that the Tang called sese. The rich set it in belts and hairpins.') },
  { id: 'yu', emoji: '🟢', name: tx('于阗玉', 'Khotan jade'), from: 'road', buy: 0, sell: 220, note: tx('于阗河里捞出的璞玉，长安、撒马尔罕都抢着要。', 'Raw jade from the river at Khotan. Chang’an and Samarkand both compete for it.') },
  { id: 'nao', emoji: '🧪', name: tx('硇砂', 'Sal ammoniac'), from: 'road', buy: 0, sell: 110, note: tx('龟兹山里采的硇砂，能入药，也是银匠焊接用的药粉。', 'From the mountains near Kucha. A medicine, and a flux for silversmiths.') },
  {
    id: 'ci',
    emoji: '🥣',
    name: tx('邢窑白瓷', 'Xing porcelain'),
    from: 'changan',
    buy: 360,
    sell: 760,
    fromTrip: 6,
    lux: true,
    fragile: true,
    special: tx('易碎：路上丢货时先碎瓷器', 'Fragile: when goods are lost, porcelain breaks first'),
    note: tx('河北邢窑的白瓷，类银类雪，唐人说「天下无贵贱通用之」。', 'White ware from the Xing kilns in Hebei, like silver, like snow. People of Tang said “rich and poor everywhere use it”.'),
  },
  {
    id: 'jing',
    emoji: '📜',
    name: tx('写经', 'Copied sutras'),
    from: 'changan',
    buy: 140,
    sell: 250,
    fromTrip: 6,
    buddhist: 0.3,
    special: tx('队里有佛教徒（白苏伐、尉迟苏罗）时卖价 +30%', 'Sale price +30% with a Buddhist in the team (Bai Sufa, Yuchi Suluo)'),
    note: tx('长安寺院抄写的佛经卷子，西域的寺院和施主肯出高价。', 'Scrolls copied in the monasteries of Chang’an. Temples and patrons in the west pay well.'),
  },
  {
    id: 'ma',
    emoji: '🐎',
    name: tx('拔汗那马', 'Ferghana horse'),
    from: 'samarkand',
    buy: 400,
    sell: 900,
    fromTrip: 6,
    lux: true,
    horse: 2,
    special: tx('自己走，不占驮位，最多 2 匹；没挡住的天气或疾病牌会死一匹（骨咄禄在队里时不会）', 'Walks by itself, takes no load slot, 2 at most. One dies for each weather or disease card not blocked (never with Kutlug in the team)'),
    note: tx('拔汗那（今费尔干纳）的好马，唐人视为汗血马的后代，长安贵人争相购买。', 'A fine horse from Ferghana. The Tang saw it as a descendant of the blood-sweating horses, and the rich of Chang’an compete for it.'),
  },
  {
    // id 'di' kept so saves from the 底也伽 days still load.
    id: 'di',
    emoji: '🪙',
    name: tx('拂菻金钱', 'Byzantine gold'),
    from: 'samarkand',
    buy: 170,
    sell: 320,
    fromTrip: 6,
    use: 'bandit',
    useText: tx('没人挡盗匪时，拿 1 袋金钱当买路钱', 'If no one blocks bandits, 1 bag buys your way through'),
    note: tx('拂菻（东罗马）的金币，在西域辗转流通。唐墓里常出土这种金币，长安人当宝贝收藏。', 'Gold coins of Fulin (Eastern Rome) that pass from hand to hand in the west. They turn up in Tang tombs; in Chang’an people treasure them.'),
  },
  {
    id: 'gong',
    emoji: '🎁',
    name: tx('康国贡品', 'Kang tribute'),
    from: 'samarkand',
    buy: 0,
    sell: 0,
    lux: true,
    tribute: true,
    special: tx('替康国王押送，不能卖、不能换，丢货时先丢它', 'Carried for the king of Kang. Can’t be sold or bartered, and is lost first'),
    note: tx('骏马的金鞍、锁子甲、金桃种子，装在贴了封条的驮箱里，送到长安鸿胪寺。', 'Golden saddles, chain mail and golden peach seeds in sealed chests, for the Court of State Ceremonial in Chang’an.'),
  },
];

export const GOOD = Object.fromEntries(GOODS.map((g) => [g.id, g])) as Record<GoodId, Good>;

export interface MarketCard {
  id: string;
  name: string;
  city: 'changan' | 'samarkand';
  text: string;
  sell?: Partial<Record<GoodId, number>>;
  buy?: Partial<Record<GoodId, number>>;
  history?: string;
}

export const MARKETS: MarketCard[] = [
  {
    id: 'junzi',
    name: tx('军资练西运', 'Army silk flows west'),
    city: 'samarkand',
    text: tx('唐军发军饷的绢帛大批流到西边，绢价被压低了。', 'Bales of silk to pay the Tang armies pour into the west and push silk prices down.'),
    sell: { juan: 0.6 },
    history: tx('唐朝每年向安西、北庭输送大量绢帛作军费。', 'Every year the Tang sent huge amounts of silk to Anxi and Beiting to pay the armies.'),
  },
  {
    id: 'zhanluan',
    name: tx('战乱物价飞涨', 'War prices'),
    city: 'samarkand',
    text: tx('城外又在打仗，银匠和琉璃作坊都关了门，西货买价涨了三成。', 'There is fighting outside the city again. Silver and glass workshops are closed, and western goods cost 30% more.'),
    buy: { yin: 1.3, boli: 1.3, jiao: 1.3 },
    history: tx('730 年代粟特人多次起兵反抗大食。', 'In the 730s the Sogdians rose against the Arabs again and again.'),
  },
  { id: 'pingchang-s', name: tx('平常年景', 'An ordinary year'), city: 'samarkand', text: tx('市面平稳，价钱照旧。', 'The market is calm, and prices are as usual.') },
  {
    id: 'hufeng',
    name: tx('长安胡风正盛', 'Foreign fashion in Chang’an'),
    city: 'changan',
    text: tx('贵人宴席流行胡食胡器，银器和琉璃抢着要。', 'Rich banquets want foreign food and tableware. Silver and glass are in demand.'),
    sell: { yin: 1.3, boli: 1.3 },
    history: tx('盛唐长安流行胡服、胡食、胡乐。', 'Foreign dress, food and music were in fashion in Chang’an at the height of the Tang.'),
  },
  {
    id: 'chuandao',
    name: tx('胡椒船到', 'Pepper ships'),
    city: 'changan',
    text: tx('广州来的海船运到一大批胡椒，长安胡椒价跌了。', 'Ships have brought a mass of pepper to Guangzhou, and the price in Chang’an has dropped.'),
    sell: { jiao: 0.7 },
    history: tx('唐代海路贸易经广州进来大量香料。', 'Under the Tang, sea trade brought large amounts of spices in through Guangzhou.'),
  },
  { id: 'pingchang-c', name: tx('平常年景', 'An ordinary year'), city: 'changan', text: tx('市面平稳，价钱照旧。', 'The market is calm, and prices are as usual.') },
];

export const START_MONEY = 600;

export type Mode = 'peace' | 'chaos';
/** Difficulty, picked when a game starts. `bad` multiplies how often bad cards come. */
export const MODES: Record<Mode, { name: string; text: string; start: number; bad: number; /** Starts with the two trips with the master. */ practice: boolean }> = {
  peace: { name: tx('太平年景', 'Peaceful times'), text: tx('开元盛世，路上太平些。先用师傅的钱学两趟，可以跳过。', 'The golden Kaiyuan era, a calmer road. First, two trips on your master’s money to learn (can be skipped).'), start: 900, bad: 0.75, practice: true },
  chaos: { name: tx('乱世', 'Troubled times'), text: tx('马贼、风沙、官吏一个比一个狠，本钱也少。没有学艺，直接上路。', 'Thieves, sandstorms and officials, each worse than the last, and less silver. No apprenticeship: straight onto the road.'), start: 500, bad: 1.3, practice: false },
};
/** Earned by the shop in Chang'an's West Market while the caravan is away. */
export const SHOP_INCOME = 200;
export const BASE_CAPACITY = 8;

/** Trip 7: the king of Kang (Samarkand) asks you to carry his tribute home to Chang'an. */
export const TRIBUTE = {
  trip: 7,
  loads: 4,
  reward: 3000,
  penalty: 1000,
  title: tx('康国王托你押送贡品', 'The king of Kang’s tribute'),
  text: tx('康国王咄曷刚受了唐朝「钦化王」的册封，要遣使谢恩。使者把贡品托给你的驼队：4 驮，贴着封条，不能卖也不能换。全数送到长安，鸿胪寺重赏 3000 银钱，下一趟还发文书，沿途官吏不敢刁难；少一驮少一分赏；一驮都没送到，要罚 1000。', 'Duohe, king of Kang, has just received a title from the Tang and sends his thanks. His envoy entrusts the tribute to you: 4 sealed loads, not to be sold or bartered. Deliver all of it and the court pays 3000 silver, and papers keep officials off your back next trip. Fewer loads, less reward. If none arrives, you are fined 1000.'),
  history: tx('天宝三载（744）唐玄宗册封康国王咄曷为钦化王；天宝年间康国屡次遣使入贡。', 'In 744 Emperor Xuanzong gave Duohe, king of Kang, the title King Qinhua. Kang sent tribute many times in the Tianbao era.'),
};

/** Trip 8: the Anxi protectorate levies caravans for the army. Choose in camp before leaving. */
export const LEVY = {
  trip: 8,
  slots: 3,
  title: tx('安西都护府征调', 'Anxi calls you up'),
  text: tx('高仙芝要领兵西征，四镇征发人马粮草。驼队要么在去程让出 3 驮位替官军把粮运到安西（回程驮位就空出来了），要么派一个人随军当差，这一趟来回都少带一人。', 'Gao Xianzhi is marching west, and the Four Garrisons gather men, horses and grain. Either give up 3 load slots on the way out to carry grain to Anxi (free again on the way back), or send one person with the army and travel one short both ways.'),
  history: tx('天宝年间高仙芝几次西征（小勃律、石国、怛罗斯），安西四镇每次都大举征发。', 'In the Tianbao era Gao Xianzhi marched west several times (Little Balur, Chach, Talas), and each time the Four Garrisons were heavily levied.'),
};
export const TRIPS = 8;
/** One more seat in the caravan: bought once in camp, from the camp after this round trip on. */
export const SEAT_COST = 4500;
/** The bought camel also carries this many loads. */
export const SEAT_CARGO = 2;
export const SEAT_FROM_TRIP = 3;
/** Silver spent on food and water per leg. */
export const FOOD = 5;
/** Skill slots of a blocker at level 1..3: each slot stops one bad card per one-way journey. */
/** Silver for medicine each time someone is hurt. */
export const HURT_COST = 25;

export const RATINGS: { min: number; name: string; text: string }[] = [
  { min: 35000, name: tx('萨宝之首', 'First Sabao'), text: tx('你的名字传遍了从长安到撒马尔罕的每一座祆祠。', 'Your name is known in every fire temple from Chang’an to Samarkand.') },
  { min: 15000, name: tx('大贾', 'Great merchant'), text: tx('西市的人都知道你的铺子，长安胡商以你为首。', 'Everyone in the Western Market knows your shop, and the foreign merchants of Chang’an look up to you.') },
  { min: 0, name: tx('行商', 'Caravan'), text: tx('八趟走下来，有赚，够一家人过日子。', 'Eight trips, and some profit: enough for a family to live on.') },
  { min: -Infinity, name: tx('折本客', 'Broken trader'), text: tx('这条路太难走了，八趟下来连本都没保住。', 'The road was too hard. After eight trips even your capital is gone.') },
];

/** 阅历 needed for level 2 and level 3. Paid from the person's own 阅历 first, then from the shared pool. */
export const UPGRADE_XP = [4, 7, 11, 16];
/** Shared 阅历 the caravan gains each round trip, free to spend on anyone. */
export const POOL_PER_TRIP = 6;
/** 阅历 every member who went on the round trip gains. */
export const MEMBER_XP = 1;
/** People who carry instead of block get 1 阅历 per this many loads delivered on each one-way journey. */
export const CARRY_XP_LOADS = 5;
export interface Situation {
  years: string;
  title: string;
  text: string;
  history: string;
  /** Card weight multipliers for this round trip. */
  weight: Record<string, number>;
  /** Kinds of trouble to expect, for the team screen. */
  expect: Category[];
  /** Card weights on the way home, replacing `weight` (missing: same as the way out). */
  backWeight?: Record<string, number>;
  backText?: string;
  /** Extra fine for officials this trip. */
  fine?: number;
  /** Chance per leg of one extra bad card of any kind: the later trips are rougher everywhere. */
  rough?: number;
  /** Dangerous legs this round trip: each draws one extra card of a kind of trouble. */
  perils?: Peril[];
}

/** A leg made worse by the times: one extra card of `cat` there. */
export interface Peril {
  /** Legs 1..6. */
  legs: number[];
  /** Only one way (missing: both ways). */
  dir?: 'out' | 'back';
  cat: Category;
  why: string;
}

/** One per round trip, following what happened in those years. */
export const SITUATIONS: Situation[] = [
  {
    years: tx('开元中', 'Mid-Kaiyuan'),
    title: tx('唐蕃议和，河西太平', 'Peace with Tibet, quiet in Hexi'),
    text: tx('唐和吐蕃正在议和，河西道上难得太平，赤岭还开了互市。头一趟出门，正是好时候。', 'Tang and Tibet are making peace. The Hexi road is quiet for once, and there is a market at Chiling. A good time for a first trip.'),
    history: tx('开元十七年（729）起唐蕃重开和议，二十一年（733）在赤岭立碑分界，并开互市。', 'From 729 Tang and Tibet talked peace again. In 733 they set up a boundary stone at Chiling and opened markets.'),
    weight: { tubo: 0.2, jieban: 1.5, hushang: 1.5 },
    expect: ['weather'],
  },
  {
    years: tx('开元中', 'Mid-Kaiyuan'),
    title: tx('开元盛世，胡商云集', 'Golden age, merchants everywhere'),
    text: tx('四海升平，西域诸国的商人络绎于道，路上处处有人问价、结伴。只是驿路上人多，难免有人生病。', 'All is calm, and merchants from the west fill the roads. Buyers and fellow travellers are everywhere. But crowded post roads also spread sickness.'),
    history: tx('开元年间唐朝国力鼎盛，安西四镇商路通畅，长安西市胡商云集。', 'In the Kaiyuan era the Tang was at its height. The roads of the Four Garrisons were open and Chang’an’s Western Market was full of foreign merchants.'),
    weight: { jieban: 2, hushang: 2, liji: 1.5, mazei: 0.5, tuqishi: 0.4 },
    expect: ['disease'],
  },
  {
    years: tx('开元末', 'Late Kaiyuan'),
    title: tx('长安胡风正盛', 'Foreign fashion in Chang’an'),
    text: tx('长安城里胡服、胡食、胡乐正时兴，贵人们争着买西域的新奇货。关上的税钱倒是一年比一年多。', 'Foreign dress, food and music are the fashion in Chang’an, and the rich want novelties from the west. But the tolls at the passes grow every year.'),
    history: tx('唐人记开元、天宝年间「太常乐尚胡曲，贵人御馔尽供胡食，士女皆竟衣胡服」。', 'A Tang history says of these years: “The court musicians prized foreign tunes, the tables of the great were all foreign food, and men and women vied to wear foreign dress.”'),
    weight: { hushang: 1.5, guosuo: 1.5, mazei: 0.6 },
    expect: ['official'],
  },
  {
    years: '734—735',
    title: tx('突骑施寇北庭', 'Türgesh attack Beiting'),
    text: tx('突骑施可汗苏禄和唐翻了脸，骑兵南下抄掠，安西各镇都在调兵征粮，关上盘查也紧了。', 'Suluk, khagan of the Türgesh, has broken with the Tang. His riders raid the south, the garrisons call up men and grain, and the passes check harder.'),
    history: tx('735 年突骑施进攻北庭，被唐军击退；安西四镇随之戒备。', 'In 735 the Türgesh attacked Beiting and were driven off. The Four Garrisons went on alert.'),
    weight: { tuqishi: 3, zhengdiao: 3, guosuo: 1.5, mazei: 1.5 },
    expect: ['bandit', 'official'],
    fine: 20,
    perils: [{ legs: [4], cat: 'bandit', why: tx('突骑施骑兵越天山南下抄掠', 'Türgesh riders cross the Tianshan to raid the south') }],
  },
  {
    years: '736—737',
    title: tx('唐蕃再战，河西戒严', 'War with Tibet, Hexi on alert'),
    text: tx('唐军偷袭吐蕃，和约破裂，河西又成了战场。关津层层勘验过所、加征税钱，吐蕃游骑出没祁连山口。这一年冬天又格外冷。', 'The Tang surprised the Tibetans, the peace is broken, and Hexi is a battlefield again. Every pass checks papers and adds tolls, and Tibetan raiders haunt the Qilian passes. The winter is unusually cold too.'),
    history: tx('737 年河西节度使崔希逸袭击吐蕃，赤岭之盟破裂；同年突骑施在吐火罗被大食击败，苏禄不久被杀。', 'In 737 Cui Xiyi of Hexi attacked the Tibetans and the Chiling peace broke down. The same year the Türgesh were beaten by the Arabs in Tokharistan, and Suluk was killed soon after.'),
    weight: { tubo: 4, guosuo: 2.5, daxue: 2, chunhong: 2, dashi: 0.5 },
    rough: 0.3,
    expect: ['official', 'bandit', 'weather'],
    fine: 30,
    perils: [{ legs: [2], cat: 'bandit', why: tx('吐蕃游骑出没祁连山口', 'Tibetan raiders haunt the Qilian passes') }],
  },
  {
    years: '738—739',
    title: tx('苏禄被杀，突骑施大乱', 'Suluk killed, Türgesh in chaos'),
    text: tx('突骑施可汗苏禄被部将杀死，各部互相攻杀，散兵游勇满碛西都是。唐军趁乱西进。', 'Suluk was killed by his own chiefs, and the clans are killing each other. Stragglers are all over the western desert, and the Tang army pushes west.'),
    history: tx('738 年苏禄被突骑施大首领所杀，部落分裂；739 年碛西节度使盖嘉运攻破碎叶，擒突骑施可汗吐火仙。', 'In 738 Türgesh chiefs killed Suluk and the tribe split. In 739 Gai Jiayun took Suyab and captured the khagan Tuhuoxian.'),
    weight: { mazei: 3, tuqishi: 2, dashi: 1 },
    rough: 0.4,
    expect: ['bandit'],
    perils: [{ legs: [5], cat: 'bandit', why: tx('突骑施散兵游勇满碛西都是', 'Türgesh stragglers are all over the western desert') }],
  },
  {
    years: '744—745',
    title: tx('回纥代突厥，草原大乱', 'Uyghurs replace the Turks'),
    text: tx('回纥联合葛逻禄、拔悉密灭了后突厥，漠北换了主人。溃散的突厥部众四处抄掠，商路上马贼骤增。天宝三载起，年也改叫「载」了。', 'The Uyghurs, with Karluks and Basmyls, have destroyed the Second Turkic Khaganate. Mongolia has new masters. Scattered Turks raid everywhere, and there are far more thieves on the road.'),
    history: tx('744 年回纥骨力裴罗自立为可汗，745 年杀后突厥最后一位可汗，后突厥汗国亡；天宝三载（744）改「年」为「载」。', 'In 744 the Uyghur Kutlug Bilge Köl made himself khagan, and in 745 he killed the last khagan of the Second Turks, ending their state.'),
    weight: { mazei: 2.5, tuqishi: 2, jieban: 0.6 },
    rough: 0.5,
    expect: ['bandit', 'weather'],
    perils: [{ legs: [4], cat: 'bandit', why: tx('溃散的突厥部众越天山南下', 'Scattered Turks are crossing the Tianshan southward') }],
  },
  {
    years: tx('天宝末', 'Late Tianbao'),
    title: tx('高仙芝西征，怛罗斯兵败', 'Gao Xianzhi defeated at Talas'),
    text: tx('高仙芝灭了石国，又领安西兵马和拔汗那、葛逻禄的援军西进，到怛罗斯迎战大食。四镇大举征发人马粮草，关津盘查极严。', 'After destroying Chach, Gao Xianzhi leads the Anxi army with Ferghana and Karluk allies to Talas to face the Arabs. The Four Garrisons are stripped of men and grain, and the passes are very strict.'),
    history: tx('天宝六载（747）高仙芝远征小勃律；九载（750）讨石国；十载（751）在怛罗斯与大食交战，葛逻禄临阵倒戈，唐军大败。', 'Gao Xianzhi marched on Little Balur in 747 and on Chach in 750. In 751 he fought the Arabs at Talas, where the Karluks changed sides and the Tang army was crushed.'),
    weight: { zhengdiao: 3, guosuo: 2, tubo: 0.4, daxue: 1.5 },
    backWeight: { mazei: 3, tuqishi: 2.5, dashi: 2.5, shiguo: 2, tubo: 1, zhengdiao: 1, jieban: 0.5 },
    backText: tx('回程：唐军在怛罗斯大败，溃兵和马贼四出抄掠，盗匪比去程多得多。', 'Way back: the Tang army is crushed at Talas. Stragglers and thieves plunder everywhere, and there are far more bandits than on the way out.'),
    rough: 0.6,
    expect: ['official', 'weather', 'bandit'],
    fine: 40,
    perils: [{ legs: [6, 5], dir: 'back', cat: 'bandit', why: tx('怛罗斯溃兵四出抄掠', 'Stragglers from Talas plunder everywhere') }],
  },
];

/** Why someone from the last caravan cannot come on the next round trip. One is drawn at each camp. */
export const AWAY: Record<PersonId, { title: string; text: string; history: string }> = {
  camel: {
    title: tx('部落转场', 'Moving pastures'),
    text: tx('伊州草场的雪下得早，族里要赶着畜群往南转场，头人捎信叫骨咄禄回去帮忙。', 'Snow came early to the pastures of Yizhou. The clan must drive the herds south, and the headman calls Kutlug home to help.'),
    history: tx('突厥等游牧部落随季节在冬夏牧场之间迁徙，伊州（今哈密）一带是唐与突厥诸部交错之地。', 'Nomads such as the Turks moved between summer and winter pastures. Yizhou (now Hami) lay where the Tang and the Turkic tribes met.'),
  },
  smith: {
    title: tx('女儿出嫁', 'A daughter’s wedding'),
    text: tx('何十三娘的女儿许给了西市一户康姓人家，婚事要她亲自操办，这一趟走不开。', 'He Shisanniang’s daughter is to marry into a Kang family of the Western Market. She must arrange it herself and can’t leave.'),
    history: tx('长安、洛阳的粟特人多在本族之间通婚，出土墓志里常见何、康、安、史等姓互相嫁娶。', 'Sogdians in Chang’an and Luoyang mostly married among themselves. Epitaphs show He, Kang, An and Shi families joined by marriage.'),
  },
  guard: {
    title: tx('被征防秋', 'Autumn guard'),
    text: tx('凉州来了文书：吐蕃秋高马肥，旧日的镇兵都要回营防秋，张怀义推不掉。', 'A letter from Liangzhou: autumn is when the Tibetans ride, and old soldiers must return to their camps. Zhang Huaiyi can’t refuse.'),
    history: tx('唐代每到秋天就从各地调兵到西北边境防备吐蕃入寇，叫作「防秋」。', 'Every autumn the Tang moved troops to the northwest against Tibetan raids. It was called the “autumn defence”.'),
  },
  interp: {
    title: tx('官府借调', 'Lent to the government'),
    text: tx('西州都督府来了胡使，缺会说龟兹话的人，把米娑匐借去当译语人。', 'Foreign envoys have come to the government in Xizhou, and no one speaks Kuchean. They borrow Mi Suofu as interpreter.'),
    history: tx('唐代鸿胪寺和边州官府都设有「译语人」，吐鲁番文书里能见到官府雇用胡人译语人的记录。', 'The Tang court and the border prefectures had official interpreters, and Turfan documents record foreigners hired for the job.'),
  },
  guide: {
    title: tx('回乡供养', 'Duty at home'),
    text: tx('白家在克孜尔新开了一个石窟，族中长辈要他回龟兹，一起请画匠、供养僧人。', 'The Bai family has opened a new cave at Kizil. The elders call him back to Kucha to hire painters and support the monks.'),
    history: tx('龟兹王族和豪族出资开凿、供养克孜尔等石窟，壁画上常画有供养人像。', 'The royal house and great families of Kucha paid for Kizil and other caves, and their portraits often appear on the walls.'),
  },
  doctor: {
    title: tx('入宫侍疾', 'Called to the palace'),
    text: tx('宫里有位亲王病了，太医署束手，派人到波斯寺请安诺娑去诊治。', 'A prince is ill and the court doctors are at a loss, so they send to the Persian Temple for An Nuosuo.'),
    history: tx('开元二十九年（741），景教僧崇一为玄宗之兄宁王李宪治病，得到厚赏，可见当时景教医僧出入宫廷。', 'In 741 the Christian monk Chongyi treated the emperor’s brother Li Xian, Prince of Ning, and was richly rewarded. Such physicians came and went at court.'),
  },
  archer: {
    title: tx('部落迁牧', 'The clan moves'),
    text: tx('炽俟部要往西边的草场迁，族里的青壮都得回去护着帐篷和羊群。', 'The Chisi clan is moving to pastures farther west, and all able men must go back to guard the tents and sheep.'),
    history: tx('葛逻禄分谋落、炽俟、踏实力三姓，原在金山（阿尔泰山）以西、北庭一带游牧，八世纪中叶逐渐西迁。', 'The three Karluk clans, Moulou, Chisi and Tashli, first herded west of the Altai around Beiting, and drifted west in the mid-8th century.'),
  },
  jade: {
    title: tx('随使入贡', 'With the tribute envoys'),
    text: tx('于阗王遣使来长安进贡美玉，使团缺懂行的人，尉迟苏罗被叫去帮着点验贡玉。', 'The king of Khotan is sending fine jade to Chang’an. The embassy needs an expert, and Yuchi Suluo is called to check the jade.'),
    history: tx('于阗是安西四镇之一，王族姓尉迟，唐代多次遣使入朝进贡玉石。', 'Khotan was one of the Four Garrisons of Anxi, ruled by the Yuchi family, and sent jade to the Tang court many times.'),
  },
};
