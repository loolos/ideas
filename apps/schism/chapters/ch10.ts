import type { Chapter } from '../types';
import { col } from './util';

export const ch10: Chapter = {
  id: 'hus',
  no: 10,
  vol: 3,
  kind: 'split',
  title: '威克利夫与胡斯',
  years: '1378–1457 年',
  place: '牛津、布拉格、康斯坦茨',
  intro: [
    '两个教宗互相绝罚的年头，谁还信教宗？牛津的神学家威克利夫说：最高的权威不是教宗，是圣经。',
    '他的书顺着一桩王室婚姻传到了布拉格，点燃了一位捷克讲道者。一百年后，路德会说自己也是他的学生。',
  ],
  background: [
    { title: '一桩婚姻', text: '1382 年英王理查二世娶了波希米亚的安妮，两国学生往来，威克利夫的书就这样到了布拉格。', tag: 'gist' },
    { title: '布拉格大学', text: '1409 年库特纳霍拉法令让捷克人在查理大学里占多数，德意志师生大批出走，大学成了胡斯派的基地。', tag: 'gist' },
  ],
  sides: [
    { id: 'hus', name: '威克利夫与胡斯', who: '牛津的威克利夫，布拉格的扬·胡斯', color: col('hussite') },
    { id: 'council', name: '公会议与教廷', who: '康斯坦茨公会议、皇帝西吉斯蒙德', color: col('trunk') },
  ],
  speeches: [
    { name: '威克利夫', title: '牛津神学家', city: 'oxford', side: 'hus', text: '圣经是唯一的最高权威。真教会是蒙神拣选的人的全体，不是教宗和他的枢机。', tag: 'gist' },
    { name: '威克利夫', title: '牛津神学家', city: 'oxford', side: 'hus', text: '祝圣以后，饼仍然是饼。说饼的本质变成了基督的身体，圣经里找不到。', tag: 'gist' },
    {
      name: '胡斯',
      title: '布拉格伯利恒小堂讲道者',
      city: 'prague',
      side: 'hus',
      text: '寻求真理，聆听真理，学习真理，热爱真理，说出真理，持守真理，至死捍卫真理。',
      tag: 'quote',
    },
    { name: '西吉斯蒙德', title: '德意志国王', city: 'constance', side: 'council', text: '我给胡斯的安全通行证，保证他平安到会，不保证他不受审判。', tag: 'gist' },
    {
      name: '胡斯',
      title: '在火刑柱前',
      city: 'constance',
      side: 'hus',
      text: '今天你们烧死一只鹅（“胡斯”在捷克语里就是鹅），一百年后会来一只你们烧不死的天鹅。',
      tag: 'legend',
    },
  ],
  claims: [
    { text: '平信徒领圣餐也应该领圣杯里的酒。', side: 'hus', why: '“饼酒同领”成了胡斯派的标志，圣杯画在他们的旗帜上。' },
    { text: '圣经要译成英语、捷克语。', side: 'hus', why: '威克利夫的追随者译出了第一部完整的英文圣经。' },
    { text: '犯了大罪的神父和教宗，就失去了权柄。', side: 'hus', why: '这是公会议定他们为异端的重要条目。' },
    { text: '赎罪券可以减免炼狱里的罪罚。', side: 'council', why: '1412 年布拉格出售赎罪券为教宗的战争筹款，胡斯公开反对。' },
    { text: '教会就是以教宗为首的有形教会。', side: 'council', why: '公会议虽然刚宣布自己高于教宗，但对胡斯的教会观同样不能接受。' },
    { text: '对异端，安全通行证可以不算数。', side: 'council', why: '会议的辩解：通行证保护的是旅途，不是异端思想。' },
  ],
  vote: {
    question: '1415 年 7 月 6 日胡斯被烧死，波希米亚愤怒了。你站在哪边？',
    from: ['trunk'],
    options: [
      { label: '与胡斯派同在，饼酒同领', branch: 'hussite' },
      { label: '服从公会议', branch: 'trunk' },
    ],
  },
  predictions: [
    {
      region: 'bohemia',
      question: '胡斯死后，波希米亚会被十字军压服吗？',
      hint: '胡斯派有一位独眼将军杰士卡，善用农民的大车结阵。',
      options: ['会，很快投降', '不会，胡斯派连续打败十字军'],
      answer: 1,
      explain: '1420–1431 年教宗发动五次十字军讨伐胡斯派，全被打败。',
    },
    {
      region: 'england',
      question: '威克利夫的追随者“罗拉德派”在英格兰会怎样？',
      hint: '1381 年英格兰刚发生过一场大规模农民起义，贵族很紧张。',
      options: ['成为主流', '被压到地下'],
      answer: 1,
      explain: '1401 年英格兰通过《烧死异端法》，罗拉德派转入地下，但他们的英文圣经手抄本一直流传到宗教改革。',
    },
  ],
  reveal: [
    '威克利夫 1384 年死于中风，没有受审。1415 年康斯坦茨会议判他为异端，1428 年遗骨被挖出焚烧，骨灰撒进斯威夫特河。',
    '胡斯带着安全通行证赴会，1415 年 7 月 6 日仍被烧死。四百多位波希米亚和摩拉维亚贵族联名抗议。',
    '1419 年布拉格“掷出窗外”事件后胡斯战争爆发。1436 年巴塞尔协定允许波希米亚饼酒同领，这是第一个被罗马正式容许的“异色”地区。',
    '1457 年，胡斯派中的一支成立合一弟兄会，后来演变为摩拉维亚弟兄会。1520 年路德写道：“我们都是胡斯派，只是自己不知道。”',
  ],
  newBranches: ['hussite'],
  gossip: [
    { title: '布拉格的窗户', text: '布拉格有“掷出窗外”的传统：1419 年胡斯派把市议员从窗户扔下去；1618 年又扔了一次，引发三十年战争。', tag: 'gist' },
    { title: '杰士卡的鼓', text: '传说杰士卡临死前要人用他的皮做一面鼓，继续带领胡斯派作战。', tag: 'legend' },
  ],
  mapEnd: { bohemia: 'hussite' },
  focus: ['oxford', 'prague', 'constance'],
};
