import { pick, type Lang, type Localized } from '../shared/i18n';

/** Display names of the tags apps use in meta.ts; an unlisted tag shows as written. */
const NAMES: Record<string, Localized> = {
  game: { en: 'game', zh: '游戏' },
  history: { en: 'history', zh: '历史' },
  map: { en: 'map', zh: '地图' },
  science: { en: 'science', zh: '科学' },
  learning: { en: 'learning', zh: '学习' },
  simulation: { en: 'simulation', zh: '模拟' },
  story: { en: 'story', zh: '故事' },
  tool: { en: 'tool', zh: '工具' },
  travel: { en: 'travel', zh: '旅行' },
};

export const tagName = (tag: string, lang: Lang) => (NAMES[tag] ? pick(NAMES[tag], lang) : tag);
