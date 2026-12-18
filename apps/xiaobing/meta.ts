import type { AppMeta } from '../../shared/types';

export const meta: AppMeta = {
  id: 'xiaobing',
  name: { en: 'Footsoldier', zh: '小兵传' },
  description: {
    en: 'Turn-by-turn Three Kingdoms skirmish: tap to move, press attack; you act once, then every enemy acts once. 9 battles. Chinese and English.',
    zh: '三国小兵回合动作游戏：点格子移动，按攻击出手；你动一下，敌人动一下。共 9 关。',
  },
  icon: new URL('./icon.svg', import.meta.url).href,
  languages: ['zh', 'en'],
  tags: ['game'],
  status: 'experimental',
  added: '2026-12-15',
};
