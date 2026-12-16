import type { Chapter } from '../types';
import { ch01 } from './ch01';
import { ch02 } from './ch02';
import { ch03 } from './ch03';
import { ch04 } from './ch04';
import { ch05 } from './ch05';
import { ch09 } from './ch09';
import { ch10 } from './ch10';
import { ch11 } from './ch11';
import { ch12 } from './ch12';
import { ch13 } from './ch13';
import { ch14 } from './ch14';

export const CHAPTERS: Chapter[] = [ch01, ch02, ch03, ch04, ch05, ch09, ch10, ch11, ch12, ch13, ch14];

/** Chapters still to come, shown greyed out in the chat list. */
export const COMING: Array<{ volume: string; title: string; years: string; en: { volume: string; title: string } }> = [
  { volume: '卷二 波旁', title: '巴黎值得一场弥撒', years: '1589–1610', en: { volume: 'Vol. 2 Bourbon', title: 'Paris Is Worth a Mass' } },
  { volume: '卷二 波旁', title: '太阳王的西班牙家人', years: '1615–1715', en: { volume: 'Vol. 2 Bourbon', title: 'The Sun King’s Spanish Family' } },
  { volume: '卷二 波旁', title: '国事诏书', years: '1740–1793', en: { volume: 'Vol. 2 Bourbon', title: 'The Pragmatic Sanction' } },
  { volume: '卷五 拿破仑', title: '波拿巴家族群', years: '1804–1815', en: { volume: 'Vol. 5 Napoleon', title: 'The Bonaparte Family Chat' } },
];
