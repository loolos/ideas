import type { AppMeta } from '../../shared/types';

export const meta: AppMeta = {
  id: 'ant-colony',
  name: { en: 'Ant Colony', zh: '蚁巢' },
  description: {
    en: 'Watch an ant colony grow in a vertical cross-section: a lone queen founds it, workers split the jobs, dig chambers, raise brood and store food. Drop food, stomp, call rain or a spider, collect achievements.',
    zh: '竖直剖面看蚁巢长大：蚁后独自建巢，工蚁分工挖土筑巢、养育幼虫、储藏食物。你可以投食、踩一脚、下雨、放蜘蛛，收集成就和彩蛋。',
  },
  icon: new URL('./icon.svg', import.meta.url).href,
  languages: ['zh', 'en'],
  tags: ['simulation', 'science'],
  status: 'experimental',
  added: '2026-12-15',
};
