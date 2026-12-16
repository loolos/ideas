import type { Person } from './types';

const BLACK = '#2b2b2b';
const DARK = '#3a2a1e';
const PURPLE = '#6b3fa0';
const GREEN = '#2f5d3f';
const WIG = '#e8e0d0';
const FAIR = '#d8b25a';

/** Volume 5: Napoleon's family, and the Habsburgs and Bourbons around them. */
export const BONAPARTE: Person[] = [
  {
    id: 'letizia', name: '莱蒂齐亚', orig: 'Letizia Ramolino Bonaparte', sex: 'f', dynasty: 'bonaparte', born: 1750, died: 1836,
    reign: '皇太后', epithet: '「皇上的母亲」',
    bio: '科西嘉人，生了十三个孩子，八个长大。儿子当了皇帝，她照样省吃俭用，说「但愿这一切能长久」。',
    look: { hair: DARK, hat: 'mourning', collar: 'plain', coat: BLACK, extra: ['stern', 'old'] },
  },
  {
    id: 'napoleon', name: '拿破仑', orig: 'Napoleon Bonaparte', sex: 'm', dynasty: 'bonaparte', born: 1769, died: 1821,
    reign: '法国皇帝 1804–1814、1815', mother: 'letizia', spouses: ['josephine', 'marieLouise'], epithet: '小个子下士',
    bio: '科西嘉小贵族出身的炮兵军官，靠打仗当上了皇帝。他把哥哥弟弟妹夫都封成了国王，还娶了哈布斯堡的公主。最后死在大西洋的圣赫勒拿岛上。',
    look: { hair: DARK, hairStyle: 'short', hat: 'bicorne', collar: 'plain', coat: '#2a3a6a' },
  },
  {
    id: 'josephine', name: '约瑟芬', orig: 'Joséphine de Beauharnais', sex: 'f', dynasty: 'noble', born: 1763, died: 1814,
    reign: '法国皇后 1804–1809', spouses: ['napoleon'],
    bio: '出生在马提尼克的寡妇，前夫在大革命中被送上断头台。比拿破仑大六岁，和他没有孩子，1809 年被迫离婚。',
    look: { hair: DARK, hairStyle: 'curly', collar: 'square', coat: '#e8e0f0', extra: ['pearls'] },
  },
  {
    id: 'josephBonaparte', name: '约瑟夫·波拿巴', orig: 'Joseph Bonaparte', sex: 'm', dynasty: 'bonaparte', born: 1768, died: 1844,
    reign: '那不勒斯国王 1806–1808；西班牙国王 1808–1813', mother: 'letizia',
    bio: '拿破仑的哥哥，性格温和，喜欢读书。被弟弟先后派去当那不勒斯国王和西班牙国王，西班牙人从来不认他。后来在美国新泽西住了很多年。',
    look: { hair: DARK, hairStyle: 'short', hat: 'crown', collar: 'fur', coat: PURPLE },
  },
  {
    id: 'lucien', name: '吕西安·波拿巴', orig: 'Lucien Bonaparte', sex: 'm', dynasty: 'bonaparte', born: 1775, died: 1840,
    reign: '卡尼诺亲王', mother: 'letizia',
    bio: '拿破仑的弟弟，1799 年雾月政变时帮了哥哥大忙。后来坚持娶自己爱的寡妇，不肯离婚，被哥哥排除在继承顺位之外，一顶王冠也没拿到。',
    look: { hair: DARK, hairStyle: 'short', collar: 'plain', coat: BLACK, extra: ['stern'] },
  },
  {
    id: 'louisBonaparte', name: '路易·波拿巴', orig: 'Louis Bonaparte', sex: 'm', dynasty: 'bonaparte', born: 1778, died: 1846,
    reign: '荷兰国王 1806–1810', mother: 'letizia', spouses: ['hortense'],
    bio: '拿破仑最疼的弟弟，被派去当荷兰国王。他真心想当个好荷兰国王，学荷兰语，处处替荷兰人说话，结果被哥哥逼着退了位。',
    look: { hair: DARK, hairStyle: 'short', hat: 'crown', collar: 'fur', coat: '#d86a1a', extra: ['pale'] },
  },
  {
    id: 'hortense', name: '奥尔唐丝', orig: 'Hortense de Beauharnais', sex: 'f', dynasty: 'noble', born: 1783, died: 1837,
    reign: '荷兰王后 1806–1810', mother: 'josephine', spouses: ['louisBonaparte'],
    bio: '约瑟芬和前夫的女儿，被继父拿破仑嫁给了自己的弟弟路易。婚姻很不幸福。她的儿子后来当上了法国皇帝拿破仑三世。',
    look: { hair: FAIR, hairStyle: 'curly', collar: 'square', coat: '#c06090', extra: ['pearls'] },
  },
  {
    id: 'napoleon3', name: '拿破仑三世', orig: 'Napoleon III', sex: 'm', dynasty: 'bonaparte', born: 1808, died: 1873,
    reign: '法国皇帝 1852–1870', father: 'louisBonaparte', mother: 'hortense',
    bio: '路易和奥尔唐丝的儿子，拿破仑的侄子，也是约瑟芬的外孙。1848 年当选总统，1852 年称帝，1870 年普法战争兵败被俘。',
    look: { hair: DARK, hairStyle: 'short', collar: 'plain', coat: '#2a3a6a', extra: ['child'] },
  },
  {
    id: 'carolineBonaparte', name: '卡罗琳·波拿巴', orig: 'Caroline Bonaparte', sex: 'f', dynasty: 'bonaparte', born: 1782, died: 1839,
    reign: '那不勒斯王后 1808–1815', mother: 'letizia', spouses: ['murat'],
    bio: '拿破仑最小的妹妹，野心最大。嫁给骑兵将领缪拉，当上了那不勒斯王后。1814 年她和丈夫背叛了哥哥，投靠了奥地利。',
    look: { hair: FAIR, hairStyle: 'curly', collar: 'square', coat: GREEN, extra: ['pearls', 'smirk'] },
  },
  {
    id: 'murat', name: '缪拉', orig: 'Joachim Murat', sex: 'm', dynasty: 'noble', born: 1767, died: 1815,
    reign: '那不勒斯国王 1808–1815', spouses: ['carolineBonaparte'], epithet: '最会穿衣服的元帅',
    bio: '旅店老板的儿子，法国最勇猛的骑兵将领，衣服上总是挂满金饰和羽毛。娶了拿破仑的妹妹，当上那不勒斯国王，最后在意大利被枪决。',
    look: { hair: DARK, hairStyle: 'curly', hat: 'crown', collar: 'fur', coat: '#c0392b', extra: ['smirk'] },
  },
  {
    id: 'jeromeBonaparte', name: '热罗姆·波拿巴', orig: 'Jérôme Bonaparte', sex: 'm', dynasty: 'bonaparte', born: 1784, died: 1860,
    reign: '威斯特伐利亚国王 1807–1813', mother: 'letizia',
    bio: '拿破仑最小的弟弟。19 岁在美国巴尔的摩娶了一位富商的女儿，被哥哥宣布婚姻无效，改娶了符腾堡公主，当上威斯特伐利亚国王。挥金如土。',
    look: { hair: DARK, hairStyle: 'curly', hat: 'crown', collar: 'fur', coat: '#5a7a2a', extra: ['young'] },
  },
  {
    id: 'leopold2', name: '利奥波德二世', orig: 'Leopold II, Holy Roman Emperor', sex: 'm', dynasty: 'habsburg', born: 1747, died: 1792,
    reign: '神圣罗马皇帝 1790–1792', father: 'francisStephen', mother: 'mariaTheresa',
    bio: '玛丽亚·特蕾莎的儿子，玛丽·安托瓦内特的哥哥。哥哥约瑟夫二世死后当了两年皇帝。',
    look: { hair: WIG, hairStyle: 'short', jaw: 1, hat: 'crown', collar: 'fur', coat: '#3c3c3c' },
  },
  {
    id: 'francis2Austria', name: '弗朗茨二世', orig: 'Francis II, Holy Roman Emperor (Francis I of Austria)', sex: 'm', dynasty: 'habsburg', born: 1768, died: 1835,
    reign: '最后一位神圣罗马皇帝 1792–1806；奥地利皇帝 1804–1835', father: 'leopold2',
    bio: '玛丽·安托瓦内特的侄子。被拿破仑打败四次，1806 年解散了延续千年的神圣罗马帝国，改称奥地利皇帝。为了和平，把女儿嫁给了拿破仑。',
    look: { hair: WIG, hairStyle: 'short', jaw: 1, hat: 'crown', collar: 'fur', coat: '#e8e8e8' },
  },
  {
    id: 'marieLouise', name: '玛丽·路易丝', orig: 'Marie Louise of Austria', sex: 'f', dynasty: 'habsburg', born: 1791, died: 1847,
    reign: '法国皇后 1810–1814；帕尔马女公爵 1814–1847', father: 'francis2Austria', spouses: ['napoleon'],
    bio: '奥地利皇帝的长女，玛丽·安托瓦内特的侄孙女。从小被教育要恨拿破仑，18 岁却奉命嫁给了他。拿破仑倒台后，她没有跟去流放地。',
    look: { hair: FAIR, hairStyle: 'curly', jaw: 1, hat: 'crown', collar: 'square', coat: '#2c4f8c', extra: ['pearls', 'young'] },
  },
  {
    id: 'napoleon2', name: '罗马王', orig: 'Napoleon II, King of Rome', sex: 'm', dynasty: 'bonaparte', born: 1811, died: 1832,
    reign: '罗马王；名义上的「拿破仑二世」', father: 'napoleon', mother: 'marieLouise', epithet: '小鹰',
    bio: '拿破仑和玛丽·路易丝的儿子，一出生就被封为罗马王。父亲倒台后在维也纳外祖父的宫廷长大，21 岁死于肺结核。',
    look: { hair: FAIR, hairStyle: 'curly', collar: 'plain', coat: '#e8e8e8', extra: ['child'] },
  },
  {
    id: 'annaPavlovna', name: '安娜·帕夫洛芙娜', orig: 'Grand Duchess Anna Pavlovna of Russia', sex: 'f', dynasty: 'noble', born: 1795, died: 1865,
    reign: '俄国女大公；后为荷兰王后',
    bio: '俄国沙皇亚历山大一世的妹妹。1810 年拿破仑向她求婚，俄国皇室以她年纪太小为由拖着不答复。后来她嫁给了荷兰国王。',
    look: { hair: FAIR, hairStyle: 'curly', collar: 'square', coat: '#c0d0e8', extra: ['young', 'pearls'] },
  },
  {
    id: 'bernadotte', name: '贝尔纳多特', orig: 'Jean-Baptiste Bernadotte (Charles XIV John of Sweden)', sex: 'm', dynasty: 'noble', born: 1763, died: 1844,
    reign: '法国元帅；瑞典王储 1810–1818；瑞典国王 1818–1844', spouses: ['desiree'],
    bio: '律师的儿子，拿破仑的元帅，一直和拿破仑不和。1810 年被瑞典人选为王储，后来反过来带兵打拿破仑。今天的瑞典国王就是他的后代。',
    look: { hair: DARK, hairStyle: 'curly', collar: 'armor', coat: '#2a3a6a' },
  },
  {
    id: 'desiree', name: '德茜蕾', orig: 'Désirée Clary', sex: 'f', dynasty: 'noble', born: 1777, died: 1860,
    reign: '瑞典王后 1818–1844', spouses: ['bernadotte'],
    bio: '马赛丝绸商的女儿，拿破仑年轻时的未婚妻，被他为了约瑟芬甩了。她姐姐朱莉嫁给了约瑟夫·波拿巴，她自己嫁给了贝尔纳多特，最后成了瑞典王后。',
    look: { hair: DARK, hairStyle: 'curly', collar: 'square', coat: '#e8d0a0', extra: ['smirk'] },
  },
  {
    id: 'louis18', name: '路易十八', orig: 'Louis XVIII of France', sex: 'm', dynasty: 'bourbon', born: 1755, died: 1824,
    reign: '法国国王 1814–1815、1815–1824', father: 'louisFerdinand',
    bio: '路易十六的弟弟。大革命后流亡了二十多年，拿破仑倒台后回国复辟。胖得走不动路，在位期间一直坐着轮椅。',
    look: { hair: WIG, hairStyle: 'short', hat: 'crown', collar: 'fur', coat: '#2f4fa3', extra: ['wide', 'old'] },
  },
];
