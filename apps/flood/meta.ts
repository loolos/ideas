import type { AppMeta } from '../../shared/types';

export const meta: AppMeta = {
  id: 'flood',
  name: { en: 'Flood Is Coming', zh: '洪水来了' },
  description: {
    en: 'Water comes down the valley every day. Raise dikes, dig channels and build dams to save the village, and turn the flow into power.',
    zh: '上游每天来水，雨季有洪峰。修堤、挖河道、筑坝蓄水保护村子，还能开闸发电。',
  },
  icon: new URL('./icon.svg', import.meta.url).href,
  languages: ['zh', 'en'],
  tags: ['game', 'simulation'],
  status: 'experimental',
  added: '2026-12-18',
};
