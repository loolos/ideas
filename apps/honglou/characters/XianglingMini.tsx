import type { MiniProps } from '../types';
import { QuizMini, type Question } from './QuizMini';

/** Fill in the missing character; lines Xiangling studies or writes in the novel, plus a few she would know. */
const LINES: Question[] = [
  { text: '大漠孤烟直，长河落日＿', from: '王维《使至塞上》，第四十八回香菱讲过', options: ['圆', '红', '斜'], answer: '圆' },
  { text: '渡头余落日，墟里上孤＿', from: '王维《辋川闲居》，第四十八回', options: ['烟', '云', '村'], answer: '烟' },
  { text: '日落江湖白，潮来天地＿', from: '王维《送邢桂州》，第四十八回', options: ['青', '宽', '黄'], answer: '青' },
  { text: '暖暖远人村，依依墟里＿', from: '陶渊明《归园田居》，第四十八回黛玉所引', options: ['烟', '人', '花'], answer: '烟' },
  { text: '精华欲掩料应难，影自娟娟魄自＿', from: '香菱第三首咏月诗，第四十九回', options: ['寒', '圆', '明'], answer: '寒' },
  { text: '博得嫦娥应自问，何缘不使永团＿', from: '香菱第三首咏月诗，第四十九回', options: ['圆', '聚', '栾'], answer: '圆' },
  { text: '两个黄鹂鸣翠柳，一行白鹭上青＿', from: '杜甫《绝句》', options: ['天', '山', '云'], answer: '天' },
  { text: '野火烧不尽，春风吹又＿', from: '白居易《赋得古原草送别》', options: ['生', '青', '来'], answer: '生' },
  { text: '举头望明月，低头思故＿', from: '李白《静夜思》', options: ['乡', '人', '园'], answer: '乡' },
];

export function XianglingMini({ run, onDone }: MiniProps) {
  return (
    <QuizMini
      title="苦吟"
      hint="补上缺的那个字：要合平仄、对仗和意境。答对诗才 +6，答错痴念 +2。"
      questions={LINES}
      turn={run.turn}
      right={{ shi: 6 }}
      wrong={{ chi: 2 }}
      onDone={onDone}
    />
  );
}
