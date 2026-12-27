import type { AppMeta } from '../../shared/types';

export const meta: AppMeta = {
  id: 'xiaobing-rush',
  name: { en: 'Soldier Rush', zh: '小兵冲阵' },
  description: {
    en: 'Portrait crowd runner: tap to steer your spearmen and archers, pick gates that add or multiply troops, cut down banner bearers before they recruit more men. Five stages: 黄巾之乱, a night battle against Lü Bu’s cavalry, the siege of Xiapi with a battering ram, a night raid to burn the granaries at Wuchao, and the retreat from Red Cliffs with fire behind and mud ahead.',
    zh: '竖屏人海冲阵：点屏指挥步兵和弓兵走位，挑加人和倍数的门，趁敌人举旗招兵前赶紧冲上去砍倒旗手。现有五关：黄巾之乱、濮阳夜战吕布骑兵、下邳攻城撞城门、火烧乌巢限时烧粮、赤壁败退逃出华容道。',
  },
  icon: new URL('./icon.svg', import.meta.url).href,
  languages: ['zh', 'en'],
  tags: ['game'],
  status: 'experimental',
  added: '2026-12-18',
};
