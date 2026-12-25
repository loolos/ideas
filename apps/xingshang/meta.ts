import type { AppMeta } from '../../shared/types';

export const meta: AppMeta = {
  id: 'xingshang',
  name: { en: 'Caravan', zh: '行商' },
  description: {
    en: 'Historical trading voyages. Level 1: lead a Sogdian caravan on the Silk Road between Chang\'an and Samarkand. Level 2: sail a Venetian merchant ship around the 15th-century Mediterranean and put the right crew on the right posts.',
    zh: '两段历史上的商路。第一关带粟特驼队往返长安和撒马尔罕，挑伙伴、挡灾祸；第二关驾威尼斯商船跑十五世纪的地中海，选港口、做买卖，把船员派到合适的岗位。',
  },
  icon: new URL('./icon.svg', import.meta.url).href,
  languages: ['zh', 'en'],
  tags: ['game', 'history'],
  status: 'experimental',
  added: '2026-12-19',
};
