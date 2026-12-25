import type { AppMeta } from '../../shared/types';

export const meta: AppMeta = {
  id: 'honglou',
  name: { en: 'Dream of Jinling', zh: '金陵残梦' },
  description: {
    en: 'Choose the fates of Dream of the Red Chamber characters, three options at a time.',
    zh: '红楼人物命运小游戏：每回三选一，走向原著或架空的结局。',
  },
  icon: new URL('./icon.svg', import.meta.url).href,
  languages: ['zh', 'en'],
  tags: ['game', 'story'],
  status: 'experimental',
  added: '2026-12-15',
};
