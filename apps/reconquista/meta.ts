import type { AppMeta } from '../../shared/types';

export const meta: AppMeta = {
  id: 'reconquista',
  name: { en: 'Dice of Iberia', zh: '骰定半岛' },
  description: {
    en: 'Share out your dice between the fronts and the treasury: conquer Iberia in 711, or hold out in Covadonga in 722.',
    zh: '把骰子分给战线和经济：711 年渡海拿下半岛，722 年在科瓦东加以少胜多。',
  },
  icon: new URL('./icon.svg', import.meta.url).href,
  languages: ['zh', 'en'],
  tags: ['game', 'history', 'map'],
  status: 'experimental',
  added: '2026-12-25',
};
