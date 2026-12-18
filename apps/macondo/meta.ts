import type { AppMeta } from '../../shared/types';

export const meta: AppMeta = {
  id: 'macondo',
  name: { en: 'Insomnia Town', zh: '失眠症小镇' },
  description: {
    en: 'Macondo from One Hundred Years of Solitude has caught the insomnia plague: name things and people from their features before the town forgets them. 6 days, each night a little different. Chinese and English.',
    zh: '《百年孤独》里的马孔多染上了失眠症：凭特征认出东西和人，趁小镇还没忘光写下名字。共 6 天，每晚规则不同。',
  },
  icon: new URL('./icon.svg', import.meta.url).href,
  languages: ['zh', 'en'],
  tags: ['game'],
  status: 'experimental',
  added: '2026-12-15',
};
