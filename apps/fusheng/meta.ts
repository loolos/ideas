import type { AppMeta } from '../../shared/types';

export const meta: AppMeta = {
  id: 'fusheng',
  name: { en: 'Ten Choices, One Life', zh: '浮生十问' },
  description: {
    en: 'Live an invented life in a real era or a novel: ten questions, three choices each, five endings per person.',
    zh: '在真实的时代或小说世界里，替一个虚构的人过完一生：十道题，每题三选一。',
  },
  icon: new URL('./icon.svg', import.meta.url).href,
  languages: ['zh', 'en'],
  tags: ['game', 'story', 'history'],
  status: 'experimental',
  added: '2026-12-24',
};
