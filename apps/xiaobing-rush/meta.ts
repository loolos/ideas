import type { AppMeta } from '../../shared/types';

export const meta: AppMeta = {
  id: 'xiaobing-rush',
  name: { en: 'Soldier Rush', zh: '小兵冲阵' },
  description: {
    en: 'Portrait crowd runner: tap to steer your spearmen and archers, pick gates that add or multiply troops, cut down banner bearers before they recruit more men. Two stages, the second a night battle against Lü Bu. Chinese UI.',
    zh: '竖屏人海冲阵：点屏指挥步兵和弓兵走位，挑加人和倍数的门，趁敌人举旗招兵前赶紧冲上去砍倒旗手。现有两关，第二关夜战吕布。',
  },
  icon: new URL('./icon.svg', import.meta.url).href,
  languages: ['zh'],
  tags: ['game'],
  status: 'experimental',
  added: '2026-12-18',
};
