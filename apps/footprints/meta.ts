import type { AppMeta } from '../../shared/types';

export const meta: AppMeta = {
  id: 'footprints',
  name: { en: 'Footprints', zh: '旅跡' },
  description: {
    en: 'A map of past trips: where, when, and a short note on each city.',
    zh: '旅行回憶地圖：去過哪裡、什麼時候，每座城市一張小卡。',
  },
  icon: new URL('./icon.svg', import.meta.url).href,
  languages: ['zh', 'en'],
  tags: ['travel', 'map'],
  status: 'experimental',
  added: '2026-12-16',
};
