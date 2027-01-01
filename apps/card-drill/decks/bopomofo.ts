import { tx } from '../../../shared/i18n';
import type { Card, Deck } from './types';
import { bopomofoWords } from './words';

// Readings are Hanyu Pinyin letters; the form used when the sound stands alone is in brackets.
const INITIALS = `
lip ㄅ b ㄆ p ㄇ m ㄈ f
tongue ㄉ d ㄊ t ㄋ n ㄌ l
throat ㄍ g ㄎ k ㄏ h
palate ㄐ j ㄑ q ㄒ x
curl ㄓ zh ㄔ ch ㄕ sh ㄖ r
teeth ㄗ z ㄘ c ㄙ s`;

const FINALS = `
single ㄚ a ㄛ o ㄜ e ㄝ ê
double ㄞ ai ㄟ ei ㄠ ao ㄡ ou
nasal ㄢ an ㄣ en ㄤ ang ㄥ eng ㄦ er
medial ㄧ i_(yi) ㄨ u_(wu) ㄩ ü_(yu)`;

const cards: Card[] = [];
for (const [group, table] of [['initials', INITIALS], ['finals', FINALS]]) {
  for (const line of table.trim().split('\n')) {
    const [row, ...rest] = line.split(' ');
    for (let i = 0; i < rest.length; i += 2) {
      cards.push({
        id: `bopo-${rest[i]}`,
        group,
        row: `${group}-${row}`,
        text: { zhuyin: rest[i], pinyin: rest[i + 1].replace('_', ' ') },
      });
    }
  }
}

export const bopomofo: Deck = {
  id: 'bopomofo',
  name: tx('注音', 'Bopomofo'),
  faces: [
    { key: 'zhuyin', label: tx('注音', 'Bopomofo'), lang: 'zh-TW' },
    { key: 'pinyin', label: tx('拼音', 'Pinyin'), lang: 'en' },
  ],
  groups: [
    { id: 'initials', name: tx('声母', 'Initials') },
    { id: 'finals', name: tx('韵母、介音', 'Finals') },
  ],
  cards,
  lookalikes: 'ㄅㄣㄋ ㄆㄡ ㄇㄈㄩㄥ ㄎㄋ ㄌㄕ ㄐㄢ ㄑㄍ ㄒㄚ ㄓㄗ ㄔㄘ ㄕㄙ ㄓㄔㄕㄖ ㄊㄘㄤ ㄚㄟ ㄛㄜㄝ ㄠㄡㄤ ㄢㄣ ㄤㄥ ㄧㄨㄩ ㄏㄈ'
    .split(' ')
    .map((s) => [...s]),
  words: bopomofoWords,
};
