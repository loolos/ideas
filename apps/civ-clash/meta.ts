import type { AppMeta } from '../../shared/types';

export const meta: AppMeta = {
  id: 'civ-clash',
  name: { en: 'Clash of Civilizations', zh: '文明对垒' },
  description: {
    en: 'Auto-battler of rival civilizations. Place and upgrade buildings on your side; soldiers march, fight and storm the enemy city by themselves. First battle: Rome against Carthage.',
    zh: '不同文明的自动对推战棋：你只管在自己这边造建筑、升级，士兵会自己出征、交战、攻城。第一战：罗马对迦太基。',
  },
  icon: new URL('./icon.svg', import.meta.url).href,
  languages: ['zh', 'en'],
  tags: ['game', 'history'],
  status: 'experimental',
  added: '2026-12-30',
};
