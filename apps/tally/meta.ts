import type { AppMeta } from '../../shared/types';

export const meta: AppMeta = {
  id: 'tally',
  name: { en: 'Tally', zh: '计数器' },
  description: {
    en: 'Count anything with several named counters. Saved on your device.',
    zh: '用多个计数器数任何东西，数据保存在本机。',
  },
  icon: new URL('./icon.svg', import.meta.url).href,
  languages: ['en', 'zh'],
  tags: ['tool'],
  status: 'experimental',
  added: '2026-12-15',
};
