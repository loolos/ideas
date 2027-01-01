import type { AppMeta } from '../../shared/types';

export const meta: AppMeta = {
  id: 'card-drill',
  name: { en: 'Card Drill', zh: '字卡雨' },
  description: {
    en: 'Learn kana, bopomofo and Spanish verb forms with quick games that repeat what you miss.',
    zh: '用小游戏练假名、注音和西语动词变位，错得多的会多出现。',
  },
  icon: new URL('./icon.svg', import.meta.url).href,
  languages: ['en', 'zh'],
  tags: ['learning', 'game'],
  status: 'experimental',
  added: '2027-01-01',
};
