import type { AppMeta } from '../../shared/types';

export const meta: AppMeta = {
  id: 'schism',
  name: { en: 'Branches', zh: '分枝' },
  description: {
    en: 'Two thousand years of Christian splits and reforms, from the parting with Judaism to the Oxford Movement: hear each side, sort their claims, vote, and watch the map and the tree change.',
    zh: '从与犹太教分道到牛津运动：听各方说理、给主张站队、投下你的一票，看地图换色、教派之树分枝。',
  },
  icon: new URL('./icon.svg', import.meta.url).href,
  languages: ['zh', 'en'],
  tags: ['game', 'history'],
  status: 'experimental',
  added: '2026-12-19',
};
