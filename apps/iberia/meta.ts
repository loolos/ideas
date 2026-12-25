import type { AppMeta } from '../../shared/types';

export const meta: AppMeta = {
  id: 'iberia',
  name: { en: 'Between the Pillars', zh: '双柱志' },
  description: {
    en: 'A timeline atlas of the Iberian Peninsula and the far side of the Strait of Gibraltar, from the first humans to today: states, cultures and key events of 30 eras on a map.',
    zh: '伊比利亚半岛与直布罗陀海峡南岸的时间轴地图：从最早的人类到今天，三十个时代的政权、文化与大事。',
  },
  icon: new URL('./icon.svg', import.meta.url).href,
  languages: ['zh', 'en'],
  tags: ['history', 'map'],
  status: 'experimental',
  added: '2026-12-21',
};
