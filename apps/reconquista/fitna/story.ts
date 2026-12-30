import { tx } from '../../../shared/i18n';

/** The real events, folded until somebody wants them, and what the game invents. */
export const STORY: { name: string; year: string; text: string }[] = [
  {
    name: tx('哈里发国裂开', 'The caliphate splits'),
    year: '1009',
    text: tx(
      '权臣桑丘洛逼哈里发立自己为继承人，科尔多瓦随即政变，穆罕默德二世上台。他排挤柏柏尔军队，柏柏尔人退到卡拉特拉瓦，另立苏莱曼为哈里发。',
      'When the strongman Sanchuelo had himself named heir to the caliph, Córdoba rose and Muhammad II took power. He turned on the Berber troops; they gathered at Calatrava and chose a caliph of their own, Sulayman.',
    ),
  },
  {
    name: tx('卡斯蒂利亚伯爵桑乔', 'Count Sancho of Castile'),
    year: '1009',
    text: tx(
      '柏柏尔人断粮，向桑乔·加西亚求援，答应给他边境的堡垒。桑乔送去粮食，又出兵同行。两军在阿尔卡拉打败了梅迪纳塞利总督瓦迪赫，随后苏莱曼进了科尔多瓦。',
      'The starving Berbers asked Sancho García for help and promised him border forts. He sent food and marched with them. Together they beat Wadih, governor of Medinaceli, at Alcalá, and Sulayman entered Córdoba.',
    ),
  },
  {
    name: tx('另一派也找了外援', 'The other side finds help too'),
    year: '1010',
    text: tx(
      '瓦迪赫到托尔托萨，请来巴塞罗那和乌尔赫尔两位伯爵，代价是钱和梅迪纳塞利。联军夺回科尔多瓦，不久又在瓜迪亚罗河边败给柏柏尔人。',
      'Wadih went to Tortosa and hired the counts of Barcelona and Urgell, for money and Medinaceli. They won Córdoba back, then lost to the Berbers on the Guadiaro.',
    ),
  },
  {
    name: tx('不打仗就拿到城', 'Castles without a fight'),
    year: tx('约 1010–1011', 'c. 1010–1011'),
    text: tx(
      '柏柏尔人再来求援时，桑乔转头向科尔多瓦要价。科尔多瓦怕他们联手，交出了一批边境堡垒，有记载说约 200 座。',
      'When the Berbers asked again, Sancho named his price to Córdoba instead. Afraid of the two joining hands, Córdoba handed over border forts, some 200 by one account.',
    ),
  },
  {
    name: tx('科尔多瓦陷落', 'The fall of Córdoba'),
    year: '1013',
    text: tx(
      '柏柏尔人围城数年，1013 年攻破科尔多瓦。哈里发国再没有恢复，1031 年废除，各地成了大大小小的泰法王国。',
      'After years of siege the Berbers took Córdoba in 1013. The caliphate never recovered; it was abolished in 1031 and broke into the taifa kingdoms.',
    ),
  },
  {
    name: tx('游戏里的简化', 'What the game simplifies'),
    year: '',
    text: tx(
      '真正打仗的地方没有这么整齐的战线。为了让两派各自连成一片，托莱多划给了柏柏尔人，其实它跟着穆罕默德二世；哈恩、梅里达、巴伦西亚也是按地理分的。柏柏尔人没有真的送过城；桑乔也没有打到这么南。',
      'The real war had no such tidy fronts. To keep the land of each side in one piece, Toledo is given to the Berbers, though it stood by Muhammad II; Jaén, Mérida and Valencia are also placed by geography. The Berbers never really gave a city away, and Sancho did not conquer this far south.',
    ),
  },
];
