import type { AppMeta } from '../../shared/types';

export const meta: AppMeta = {
  id: 'card-drill',
  name: { en: 'Card Drill', zh: '字卡雨' },
  description: {
    en: 'Learn hiragana, katakana and bopomofo with four quick games that repeat what you miss.',
    zh: '用四个小游戏练平假名、片假名和注音，错得多的会多出现。',
  },
  icon: new URL('./icon.svg', import.meta.url).href,
  languages: ['en', 'zh'],
  tags: ['learning', 'game'],
  status: 'experimental',
  added: '2027-01-01',
};
