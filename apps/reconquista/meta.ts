import type { AppMeta } from '../../shared/types';

export const meta: AppMeta = {
  id: 'reconquista',
  name: { en: 'Dice of Iberia', zh: '骰定半岛' },
  description: {
    en: 'Share out your dice between the fronts and the treasury: conquer Iberia in 711, hold out in Covadonga in 722, keep an alliance together in 939, play two rivals off in 1009, or take Toledo before the Almoravids land in 1085.',
    zh: '把骰子分给战线和经济：711 年渡海拿下半岛，722 年在科瓦东加以少胜多，939 年联合盟友迎战哈里发，1009 年在两派之间周旋取利，1085 年抢在黑色大军登陆前拿下托莱多。',
  },
  icon: new URL('./icon.svg', import.meta.url).href,
  languages: ['zh', 'en'],
  tags: ['game', 'history', 'map'],
  status: 'experimental',
  added: '2026-12-25',
};
