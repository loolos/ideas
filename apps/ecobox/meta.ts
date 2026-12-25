import type { AppMeta } from '../../shared/types';

export const meta: AppMeta = {
  id: 'ecobox',
  name: { en: 'Eco Box', zh: '生态箱' },
  description: {
    en: 'A top-down ecosystem in a box: drop grass, rabbits, deer, foxes, wolves and mushrooms, then watch them breed, compete, migrate and cycle. Keep as many species alive as you can.',
    zh: '俯视的小生态箱：投放草、兔、鹿、狐、狼和蘑菇，看它们自己繁殖、竞争、迁徙，种群此消彼长。努力让更多物种长久共存。',
  },
  icon: new URL('./icon.svg', import.meta.url).href,
  languages: ['zh', 'en'],
  tags: ['simulation', 'science'],
  status: 'experimental',
  added: '2026-12-18',
};
