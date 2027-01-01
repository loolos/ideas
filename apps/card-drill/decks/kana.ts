import { tx } from '../../../shared/i18n';
import type { Card, Deck } from './types';
import { hiraganaWords, katakanaWords } from './words';

// Hepburn romanization. Each line: row id, then "kana reading" pairs in hiragana.
const SEION = `
a あ a い i う u え e お o
k か ka き ki く ku け ke こ ko
s さ sa し shi す su せ se そ so
t た ta ち chi つ tsu て te と to
n な na に ni ぬ nu ね ne の no
h は ha ひ hi ふ fu へ he ほ ho
m ま ma み mi む mu め me も mo
y や ya ゆ yu よ yo
r ら ra り ri る ru れ re ろ ro
w わ wa を o_(wo) ん n`;

const DAKUON = `
g が ga ぎ gi ぐ gu げ ge ご go
z ざ za じ ji ず zu ぜ ze ぞ zo
d だ da ぢ ji づ zu で de ど do
b ば ba び bi ぶ bu べ be ぼ bo
p ぱ pa ぴ pi ぷ pu ぺ pe ぽ po`;

const YOON = `
ky きゃ kya きゅ kyu きょ kyo
sh しゃ sha しゅ shu しょ sho
ch ちゃ cha ちゅ chu ちょ cho
ny にゃ nya にゅ nyu にょ nyo
hy ひゃ hya ひゅ hyu ひょ hyo
my みゃ mya みゅ myu みょ myo
ry りゃ rya りゅ ryu りょ ryo
gy ぎゃ gya ぎゅ gyu ぎょ gyo
j じゃ ja じゅ ju じょ jo
by びゃ bya びゅ byu びょ byo
py ぴゃ pya ぴゅ pyu ぴょ pyo`;

/** Katakana sit exactly 0x60 above hiragana in Unicode. */
const toKatakana = (s: string) =>
  [...s].map((c) => String.fromCharCode(c.charCodeAt(0) + 0x60)).join('');

function cards(prefix: string, convert: (s: string) => string): Card[] {
  const out: Card[] = [];
  for (const [group, table] of [['seion', SEION], ['dakuon', DAKUON], ['yoon', YOON]]) {
    for (const line of table.trim().split('\n')) {
      const [row, ...rest] = line.split(' ');
      for (let i = 0; i < rest.length; i += 2) {
        out.push({
          // The hiragana is part of the id: it is unique, while ji and zu are not.
          id: `${prefix}-${rest[i]}`,
          group,
          row: `${group}-${row}`,
          text: { kana: convert(rest[i]), roma: rest[i + 1].replace('_', ' ') },
        });
      }
    }
  }
  return out;
}

const split = (sets: string) => sets.split(' ').map((s) => [...s]);
const VOICED = 'かが きぎ くぐ けげ こご さざ しじ すず せぜ そぞ ただ つづ てで とど はばぱ ひびぴ ふぶぷ へべぺ ほぼぽ';

const groups = [
  { id: 'seion', name: tx('清音', 'Basic') },
  { id: 'dakuon', name: tx('浊音、半浊音', 'Voiced (゛゜)') },
  { id: 'yoon', name: tx('拗音', 'Combined (ゃゅょ)') },
];
const roma = { key: 'roma', label: tx('读音', 'Reading'), lang: 'en' };

export const hiragana: Deck = {
  id: 'hiragana',
  name: tx('平假名', 'Hiragana'),
  faces: [{ key: 'kana', label: tx('假名', 'Kana'), lang: 'ja' }, roma],
  groups,
  cards: cards('hira', (s) => s),
  lookalikes: split(`あお ぬめ わねれ るろ きさち はほけ いり こに つし うら たな しも すむ くへ まほ ${VOICED}`),
  words: hiraganaWords,
};

export const katakana: Deck = {
  id: 'katakana',
  name: tx('片假名', 'Katakana'),
  faces: [{ key: 'kana', label: tx('假名', 'Kana'), lang: 'ja' }, roma],
  groups,
  cards: cards('kata', toKatakana),
  lookalikes: split(
    `シツ ソンリノ クケタ ワウフ コユヨロ ヌスメ ナメ チテ アマ ルレ ヒセ ラヲフ ホオ エユ カヤ サセ ${VOICED.split(' ').map(toKatakana).join(' ')}`,
  ),
  words: katakanaWords,
};
