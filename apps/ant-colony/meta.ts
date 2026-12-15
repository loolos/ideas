import type { AppMeta } from '../../shared/types';

export const meta: AppMeta = {
  id: 'ant-colony',
  name: { en: 'Ant Colony', zh: '蚁巢' },
  description: {
    en: 'Watch an ant colony grow in a vertical cross-section: a lone queen founds it, workers split the jobs, dig chambers, raise brood and store food. Drop food to help.',
    zh: '竖直剖面看蚁巢长大：蚁后独自建巢，工蚁分工挖土筑巢、养育幼虫、储藏食物。你可以在地面投放食物。',
  },
  icon: new URL('./icon.svg', import.meta.url).href,
  languages: ['zh', 'en'],
  tags: ['simulation', 'science'],
  status: 'experimental',
  added: '2026-12-15',
};
