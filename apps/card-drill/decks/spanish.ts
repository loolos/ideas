import { tx } from '../../../shared/i18n';
import type { Card, Deck, VerbForm } from './types';

/*
 * One card per verb, tense and person: "tuvieron" = "they had (preterite)". The other side
 * is English in both languages of the app. "|" cuts a form into stem and ending, the two
 * pieces the siege asks for.
 */

const TENSES = ['present', 'preterite', 'imperfect', 'future'] as const;
type Tense = (typeof TENSES)[number];

const SUBJECTS = ['I', 'you', 'he/she', 'we', 'you all', 'they'];

const ENDINGS: Record<string, string> = {
  'present ar': 'o as a amos áis an',
  'present er': 'o es e emos éis en',
  'present ir': 'o es e imos ís en',
  'preterite ar': 'é aste ó amos asteis aron',
  'preterite er': 'í iste ió imos isteis ieron',
  'preterite ir': 'í iste ió imos isteis ieron',
  'imperfect ar': 'aba abas aba ábamos abais aban',
  'imperfect er': 'ía ías ía íamos íais ían',
  'imperfect ir': 'ía ías ía íamos íais ían',
};
const FUTURE = 'é ás á emos éis án';

interface Verb {
  /** Base, he/she form and past; the last two may be left out for irregular `english`. */
  en: [string, string, string];
  /** Forms that do not follow the rules, or only the stem for the future. */
  present?: string;
  preterite?: string;
  imperfect?: string;
  future?: string;
  /** English that does not follow the pattern of the other verbs. */
  english?: Partial<Record<Tense, string>>;
  /** Shown in the brackets when the English alone does not tell which verb it is. */
  note?: boolean;
}

/** Most useful first; each line of four is learned together. */
const VERBS: Record<string, Verb> = {
  ser: {
    en: ['be', 'is', 'was'], note: true,
    present: 's|oy er|es es s|omos s|ois s|on',
    preterite: 'fu|i fu|iste fu|e fu|imos fu|isteis fu|eron',
    imperfect: 'er|a er|as er|a ér|amos er|ais er|an',
  },
  tener: {
    en: ['have', 'has', 'had'],
    present: 'teng|o tien|es tien|e ten|emos ten|éis tien|en',
    preterite: 'tuv|e tuv|iste tuv|o tuv|imos tuv|isteis tuv|ieron',
    future: 'tendr',
  },
  hablar: { en: ['speak', 'speaks', 'spoke'] },
  ir: {
    en: ['go', 'goes', 'went'],
    present: 'v|oy v|as v|a v|amos v|ais v|an',
    preterite: 'fu|i fu|iste fu|e fu|imos fu|isteis fu|eron',
    imperfect: 'ib|a ib|as ib|a íb|amos ib|ais ib|an',
  },

  estar: {
    en: ['be', 'is', 'was'], note: true,
    present: 'est|oy est|ás est|á est|amos est|áis est|án',
    preterite: 'estuv|e estuv|iste estuv|o estuv|imos estuv|isteis estuv|ieron',
  },
  comer: { en: ['eat', 'eats', 'ate'] },
  hacer: {
    en: ['do', 'does', 'did'],
    present: 'hag|o hac|es hac|e hac|emos hac|éis hac|en',
    preterite: 'hic|e hic|iste hiz|o hic|imos hic|isteis hic|ieron',
    future: 'har',
  },
  vivir: { en: ['live', 'lives', 'lived'] },

  poder: {
    en: ['can', 'can', 'could'],
    english: { preterite: 'managed to', imperfect: 'could', future: 'will be able to' },
    present: 'pued|o pued|es pued|e pod|emos pod|éis pued|en',
    preterite: 'pud|e pud|iste pud|o pud|imos pud|isteis pud|ieron',
    future: 'podr',
  },
  querer: {
    en: ['want', 'wants', 'wanted'],
    present: 'quier|o quier|es quier|e quer|emos quer|éis quier|en',
    preterite: 'quis|e quis|iste quis|o quis|imos quis|isteis quis|ieron',
    future: 'querr',
  },
  decir: {
    en: ['say', 'says', 'said'],
    present: 'dig|o dic|es dic|e dec|imos dec|ís dic|en',
    preterite: 'dij|e dij|iste dij|o dij|imos dij|isteis dij|eron',
    future: 'dir',
  },
  venir: {
    en: ['come', 'comes', 'came'],
    present: 'veng|o vien|es vien|e ven|imos ven|ís vien|en',
    preterite: 'vin|e vin|iste vin|o vin|imos vin|isteis vin|ieron',
    future: 'vendr',
  },

  ver: {
    en: ['see', 'sees', 'saw'],
    present: 've|o v|es v|e v|emos v|eis v|en',
    preterite: 'v|i v|iste v|io v|imos v|isteis v|ieron',
    imperfect: 've|ía ve|ías ve|ía ve|íamos ve|íais ve|ían',
  },
  dar: {
    en: ['give', 'gives', 'gave'],
    present: 'd|oy d|as d|a d|amos d|ais d|an',
    preterite: 'd|i d|iste d|io d|imos d|isteis d|ieron',
  },
  saber: {
    en: ['know', 'knows', 'knew'],
    english: { preterite: 'found out', imperfect: 'knew' },
    present: 'sé sab|es sab|e sab|emos sab|éis sab|en',
    preterite: 'sup|e sup|iste sup|o sup|imos sup|isteis sup|ieron',
    future: 'sabr',
  },
  poner: {
    en: ['put', 'puts', 'put'],
    present: 'pong|o pon|es pon|e pon|emos pon|éis pon|en',
    preterite: 'pus|e pus|iste pus|o pus|imos pus|isteis pus|ieron',
    future: 'pondr',
  },

  salir: {
    en: ['leave', 'leaves', 'left'],
    present: 'salg|o sal|es sal|e sal|imos sal|ís sal|en',
    future: 'saldr',
  },
  pensar: {
    en: ['think', 'thinks', 'thought'],
    present: 'piens|o piens|as piens|a pens|amos pens|áis piens|an',
  },
  dormir: {
    en: ['sleep', 'sleeps', 'slept'],
    present: 'duerm|o duerm|es duerm|e dorm|imos dorm|ís duerm|en',
    preterite: 'dorm|í dorm|iste durm|ió dorm|imos dorm|isteis durm|ieron',
  },
  pedir: {
    en: ['ask for', 'asks for', 'asked for'],
    present: 'pid|o pid|es pid|e ped|imos ped|ís pid|en',
    preterite: 'ped|í ped|iste pid|ió ped|imos ped|isteis pid|ieron',
  },
};

function forms(name: string, verb: Verb, tense: Tense): { pieces: string[]; irregular: boolean }[] {
  const stem = name.slice(0, -2);
  const plain = tense === 'future'
    ? FUTURE.split(' ').map((e) => `${name}|${e}`)
    : ENDINGS[`${tense} ${name.slice(-2)}`].split(' ').map((e) => `${stem}|${e}`);
  const own = verb[tense];
  const list = !own ? plain
    : tense === 'future' ? FUTURE.split(' ').map((e) => `${own}|${e}`)
    : own.split(' ');
  return list.map((form, i) => ({
    pieces: form.split('|'),
    irregular: form.replace('|', '') !== plain[i].replace('|', ''),
  }));
}

/** The English verb for a person, e.g. "used to have". */
function does(verb: Verb, tense: Tense, person: number): string {
  const [base, third, past] = verb.en;
  const own = verb.english?.[tense];
  if (own) return own;
  if (base === 'be' && tense === 'present') return ['am', 'are', 'is', 'are', 'are', 'are'][person];
  if (base === 'be' && tense === 'preterite') return person === 0 || person === 2 ? 'was' : 'were';
  return { present: person === 2 ? third : base, preterite: past, imperfect: `used to ${base}`, future: `will ${base}` }[tense];
}

export const phrase = (verb: string, tense: string, person: number) => does(VERBS[verb], tense as Tense, person);

function english(name: string, verb: Verb, tense: Tense, person: number): string {
  return `${SUBJECTS[person]} ${does(verb, tense, person)} (${verb.note ? `${name}, ` : ''}${tense})`;
}

const names = Object.keys(VERBS);
const table = new Map<string, Card>();
for (const name of names) {
  for (const tense of TENSES) {
    forms(name, VERBS[name], tense).forEach(({ pieces, irregular }, person) => {
      const form: VerbForm = { verb: name, tense, person, pieces, irregular };
      const es = pieces.join('');
      table.set(`${name} ${tense} ${person}`, {
        id: `es-${name}-${tense}-${person}`,
        group: tense,
        row: name,
        // "fui" is both "I was" and "I went": the two must never be asked side by side.
        sound: es,
        text: { es, en: english(name, VERBS[name], tense, person) },
        form,
      });
    });
  }
}

// Four verbs at a time. Persons rotate, so that even the first few cards are a mix.
const cards: Card[] = [];
for (let at = 0; at < names.length; at += 4) {
  for (const turn of SUBJECTS.keys()) {
    TENSES.forEach((tense, t) => {
      names.slice(at, at + 4).forEach((name, v) => cards.push(table.get(`${name} ${tense} ${(turn + v + t * 2) % 6}`)!));
    });
  }
}

const es = (name: string, tense: string, person: number) => table.get(`${name} ${tense} ${person}`)!.text.es;

export const spanish: Deck = {
  id: 'spanish',
  name: tx('西语变位', 'Spanish verbs'),
  faces: [
    { key: 'es', label: tx('西语', 'Spanish'), lang: 'es' },
    { key: 'en', label: tx('英文', 'English'), lang: 'en' },
  ],
  groups: [
    { id: 'present', name: tx('现在时', 'Present') },
    { id: 'preterite', name: tx('简单过去时', 'Preterite') },
    { id: 'imperfect', name: tx('过去未完成时', 'Imperfect') },
    { id: 'future', name: tx('将来时', 'Future') },
  ],
  cards,
  // Same verb with another person or another tense: that is what has to be told apart.
  lookalikes: names.flatMap((name) => [
    ...TENSES.map((tense) => [...SUBJECTS.keys()].map((p) => es(name, tense, p))),
    ...[...SUBJECTS.keys()].map((p) => TENSES.map((tense) => es(name, tense, p))),
  ]),
  verbs: true,
};
