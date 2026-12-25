import type { AppMeta } from '../../shared/types';

export const meta: AppMeta = {
  id: 'royal-chat',
  name: { en: 'Royal Group Chat', zh: '王室群聊' },
  description: {
    en: 'European royal families as group chats: the group owner is the crown. Pick who inherits, then see the history.',
    zh: '把欧洲王室写成群聊：群主就是王位。由你选新群主，选完揭晓史实。',
  },
  icon: new URL('./icon.svg', import.meta.url).href,
  languages: ['zh', 'en'],
  tags: ['game', 'history'],
  status: 'experimental',
  added: '2026-12-16',
};
