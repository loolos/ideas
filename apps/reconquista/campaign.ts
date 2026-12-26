import { tx } from '../../shared/i18n';

/** The campaign of 711: places, numbers and the history behind them. */
export type FrontId = 'strait' | 'west' | 'centre' | 'east';
/** First the crossing, a short lesson with a single road; then the peninsula with three fronts. */
export type StageId = 'landing' | 'conquest';
export type LonLat = [number, number];

export interface City {
  id: string;
  name: string;
  at: LonLat;
  /** Steps from the city before it, more for a longer way on the real map. An army goes as many steps a month as it wins by. */
  road: number;
  /** Added to the garrison's dice every month of the siege. */
  wall: number;
  /** Siege points needed to take it. */
  need: number;
  /** `army`: the rest of the army comes ashore and the next stage begins. */
  /** `none`: a city taken again; its prize has been paid. */
  reward: 'die' | 'gold' | 'purse' | 'army' | 'none';
  year: string;
  /** Shown only when the player unfolds it. */
  story: string;
}

export interface FrontLine {
  /** Where the road starts on the map. */
  from: LonLat;
  /** Name of the starting town, when it is on the map. */
  fromName?: string;
  /** Bends of the road between the start and the first city. */
  via?: LonLat[];
  cities: City[];
}

export const STAGE_FRONTS: Record<StageId, FrontId[]> = { landing: ['strait'], conquest: ['west', 'centre', 'east'] };
const LANDING: LonLat = [-5.45, 36.13];

export const FRONTS: Record<FrontId, FrontLine> = {
  strait: {
    from: [-5.31, 35.89],
    fromName: tx('休达', 'Ceuta'),
    cities: [
      {
        id: 'algeciras', name: tx('阿尔赫西拉斯', 'Algeciras'), at: LANDING, road: 5, wall: 2, need: 10, reward: 'army', year: '711',
        story: tx(
          '塔里克从休达一带渡海，在直布罗陀的巨岩旁登陆，再到对面的海湾站稳脚跟，等后续人马过来。传说渡船是休达的朱利安伯爵借的，因为他和国王罗德里克有仇。',
          'Tariq crossed from the area of Ceuta, landed by the rock of Gibraltar and secured the bay beside it while more men came over. Legend says the ships were lent by Count Julian of Ceuta, who had a grudge against King Roderic.',
        ),
      },
    ],
  },
  west: {
    from: LANDING,
    cities: [
      {
        id: 'sevilla', name: tx('塞维利亚', 'Seville'), at: [-5.98, 37.39], road: 5, wall: 1, need: 5, reward: 'purse', year: '712',
        story: tx(
          '711 年的胜利来得太快，北非总督穆萨第二年亲自带来一支约一万八千人的大军，以阿拉伯人为主。他没有沿塔里克的老路走，而是先取塞维利亚。几年后，安达卢斯的第一个首府就设在这里。',
          'The victory of 711 came so fast that Musa, governor of North Africa, crossed over himself the next year with about 18,000 men, most of them Arabs. Instead of following Tariq’s road he took Seville first. A few years later it became the first capital of al-Andalus.',
        ),
      },
      {
        id: 'merida', name: tx('梅里达', 'Mérida'), at: [-6.34, 38.92], road: 6, wall: 2, need: 10, reward: 'gold', year: '713',
        story: tx(
          '梅里达是罗马时代的大城，城墙坚固，是这场征服里抵抗最久的城市之一。穆萨围了好几个月，城里才谈判投降。多数史书写 713 年，也有写 712 年的。',
          'Mérida had been a great Roman city. Behind its strong walls it resisted longer than almost any other town. Musa besieged it for months before it agreed to surrender. Most accounts say 713, some 712.',
        ),
      },
    ],
  },
  centre: {
    from: LANDING,
    cities: [
      {
        id: 'cordoba', name: tx('科尔多瓦', 'Córdoba'), at: [-4.78, 37.88], road: 6, wall: 1, need: 5, reward: 'die', year: '711',
        story: tx(
          '711 年 7 月，国王罗德里克战败失踪，西哥特再没有能统一指挥的人。塔里克分兵几路，其中一支骑兵拿下了科尔多瓦。两百多年后，这里成了哈里发的都城，是当时西欧最大的城市之一。',
          'In July 711 King Roderic was beaten and vanished, and no one was left to lead the Visigoths. Tariq split his army, and a troop of horsemen took Córdoba. Two centuries later it was the seat of a caliph and one of the largest cities in western Europe.',
        ),
      },
      {
        id: 'toledo', name: tx('托莱多', 'Toledo'), at: [-4.02, 39.86], road: 7, wall: 1, need: 6, reward: 'gold', year: '711',
        story: tx(
          '托莱多是西哥特王国的首都。塔里克赶到时，许多贵族和教士已经逃走，几乎没有像样的抵抗。首都一丢，各地只能各自谈判或各自守城。',
          'Toledo was the capital of the Visigothic kingdom. When Tariq arrived, many nobles and churchmen had already fled and there was hardly a fight. With the capital gone, every region had to bargain or hold out on its own.',
        ),
      },
    ],
  },
  east: {
    from: LANDING,
    via: [[-3.6, 37.18]],
    cities: [
      {
        id: 'orihuela', name: tx('奥里韦拉', 'Orihuela'), at: [-0.94, 38.08], road: 9, wall: 1, need: 5, reward: 'gold', year: '713',
        story: tx(
          '领主狄奥德米尔没有死守，而是签了一份条约：每年交钱交粮，换取保留领地、人身安全和基督教信仰。条约的文本流传到今天，是了解这场征服最直接的材料之一。',
          'Its lord Theodemir did not fight to the end. He signed a treaty: money and grain every year, in return for his lands, the safety of his people and their Christian faith. The text survives and is one of the most direct sources we have.',
        ),
      },
      {
        id: 'zaragoza', name: tx('萨拉戈萨', 'Zaragoza'), at: [-0.88, 41.65], road: 8, wall: 1, need: 6, reward: 'gold', year: tx('约 714', 'c. 714'),
        story: tx(
          '塔里克和穆萨会合后沿埃布罗河谷北上，拿下萨拉戈萨，此后这里长期是安达卢斯的北方重镇。不久，哈里发把两人都召回了大马士革，他们再也没有回来。',
          'Tariq and Musa joined forces, marched up the Ebro valley and took Zaragoza, for centuries the northern stronghold of al-Andalus. Soon afterwards the caliph called both men back to Damascus. Neither returned.',
        ),
      },
    ],
  },
};

export const CITIES: Record<StageId, City[]> = {
  landing: FRONTS.strait.cities,
  conquest: STAGE_FRONTS.conquest.flatMap((id) => FRONTS[id].cities),
};

/** The mountains of the north, inside `west`..`east` and north of `south`. Nobody takes them for good, so they never change colour on the map. */
export const ASTURIAS = {
  name: tx('阿斯图里亚斯', 'Asturias'),
  year: tx('约 714—722', 'c. 714–722'),
  west: -7.1,
  east: -3.3,
  south: 42.95,
  at: [-5.2, 43.22] as LonLat,
  story: tx(
    '穆萨的军队约在 714 年到过这里，在希洪留下少量守军，但没能站稳。佩拉约起兵反抗，在科瓦东加获胜，一般认为是 718 年或 722 年，阿斯图里亚斯王国由此开始。所以地图上这片山区始终不会变绿。',
    'Musa’s army passed through around 714 and left a small garrison in Gijón, but it did not last. Pelayo rose against it and won at Covadonga, usually dated 718 or 722, and the kingdom of Asturias began. That is why these mountains never turn green on the map.',
  ),
};

export const BACKGROUND = tx(
  '711 年，塔里克率几千人渡过海峡，登陆的巨岩从此叫"塔里克山"，也就是直布罗陀。当时西哥特王国正为王位内斗。几年之内，半岛大部分归入倭马亚哈里发国，称为安达卢斯。只有北方山区没有真正归服，后来的基督教王国就从那里长出来。游戏里的一个月只是回合，真实的征服用了好几年。',
  'In 711 Tariq crossed the Strait with a few thousand men. The rock where he landed is still called “Tariq’s Mountain”: Gibraltar. The Visigothic kingdom was torn by a fight for its throne. Within a few years most of the peninsula belonged to the Umayyad Caliphate, as al-Andalus. Only the mountains of the north never really submitted, and the later Christian kingdoms grew from there. A month here is only a turn: the real conquest took years.',
);
