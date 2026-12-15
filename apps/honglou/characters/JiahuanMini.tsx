import type { MiniProps } from '../types';
import { QuizMini, type Question } from './QuizMini';

/** Lantern riddles from chapter 22, plus a few more in the same spirit. */
const RIDDLES: Question[] = [
  { text: '能使妖魔胆尽摧，身如束帛气如雷。一声震得人方恐，回首相看已化灰。', from: '元春之谜，第二十二回', options: ['爆竹', '香炉', '鼓'], answer: '爆竹' },
  { text: '天运人功理不穷，有功无运也难逢。因何镇日纷纷乱，只为阴阳数不同。', from: '迎春之谜，第二十二回', options: ['算盘', '棋盘', '骰子'], answer: '算盘' },
  { text: '阶下儿童仰面时，清明妆点最堪宜。游丝一断浑无力，莫向东风怨别离。', from: '探春之谜，第二十二回', options: ['风筝', '柳絮', '秋千'], answer: '风筝' },
  { text: '前身色相总无成，不听菱歌听佛经。莫道此生沉黑海，性中自有大光明。', from: '惜春之谜，第二十二回', options: ['佛前海灯', '木鱼', '念珠'], answer: '佛前海灯' },
  { text: '身自端方，体自坚硬。虽不能言，有言必应。', from: '贾政之谜，第二十二回', options: ['砚台', '镇纸', '印章'], answer: '砚台' },
  { text: '猴子身轻站树梢。（打一果名）', from: '贾母之谜，第二十二回', options: ['荔枝', '桃子', '香蕉'], answer: '荔枝' },
  { text: '大哥有角只八个，二哥有角只两根。大哥只在床上坐，二哥爱在房上蹲。', from: '贾环自己的谜，第二十二回', options: ['枕头和兽头', '桌子和瓦片', '箱子和烟囱'], answer: '枕头和兽头' },
  { text: '有眼无珠腹内空，荷花出水喜相逢。梧桐叶落分离别，恩爱夫妻不到冬。', from: '宝钗之谜，第二十二回（程高本）', options: ['竹夫人', '扇子', '凉席'], answer: '竹夫人' },
];

export function JiahuanMini({ run, onDone }: MiniProps) {
  return (
    <QuizMini
      title="猜灯谜"
      hint="元宵的灯谜，猜中了出息 +6，猜错了被人笑，怨气 +4。"
      questions={RIDDLES}
      turn={run.turn}
      right={{ chu: 6 }}
      wrong={{ yuan: 4 }}
      onDone={onDone}
    />
  );
}
