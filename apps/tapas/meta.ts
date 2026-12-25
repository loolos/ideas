import type { AppMeta } from '../../shared/types';

export const meta: AppMeta = {
  id: 'tapas',
  name: { en: 'Tapas Bar', zh: 'Tapas 小酒馆' },
  description: {
    en: 'Put Spanish tapas next to hungry guests. Dishes they love and classic pairings earn bigger tips.',
    zh: '把西班牙小菜放到顾客旁边。合口味、搭得好，小费就多。',
  },
  icon: new URL('./icon.svg', import.meta.url).href,
  languages: ['zh', 'en'],
  tags: ['game', 'puzzle', 'food'],
  status: 'experimental',
  added: '2026-12-23',
};
