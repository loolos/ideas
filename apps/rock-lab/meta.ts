import type { AppMeta } from '../../shared/types';

export const meta: AppMeta = {
  id: 'rock-lab',
  name: { en: 'Rock Lab', zh: '造岩工坊' },
  description: {
    en: 'A geology puzzle: shape a cross-section with volcanoes, water, weathering, life, plate movement and time to learn how rocks form.',
    zh: '地质学模拟：在地层横截面上用火山、水流、风化、生物、板块运动和时间造出目标岩石，学习各种岩石的成因。',
  },
  icon: new URL('./icon.svg', import.meta.url).href,
  languages: ['zh', 'en'],
  tags: ['game', 'science'],
  status: 'experimental',
  added: '2026-12-15',
};
