import type { AppMeta } from '../../shared/types';

export const meta: AppMeta = {
  id: 'reconquista',
  name: { en: 'Dice of Iberia', zh: '骰定半岛' },
  description: {
    en: 'Share out your dice between three fronts, sieges and the treasury, and win the Iberian Peninsula.',
    zh: '把骰子分给三条战线、攻城和经济，一步步拿下伊比利亚半岛。',
  },
  icon: new URL('./icon.svg', import.meta.url).href,
  languages: ['zh', 'en'],
  tags: ['game', 'history', 'map'],
  status: 'experimental',
  added: '2026-12-25',
};
