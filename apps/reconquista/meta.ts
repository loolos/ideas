import type { AppMeta } from '../../shared/types';

export const meta: AppMeta = {
  id: 'reconquista',
  name: { en: 'Dice of Iberia', zh: '骰定半岛' },
  description: {
    en: 'Share out your dice between three fronts and the treasury, and take the Iberian Peninsula in 711.',
    zh: '711 年，大军渡海。把骰子分给三条战线和经济，拿下伊比利亚半岛。',
  },
  icon: new URL('./icon.svg', import.meta.url).href,
  languages: ['zh', 'en'],
  tags: ['game', 'history', 'map'],
  status: 'experimental',
  added: '2026-12-25',
};
