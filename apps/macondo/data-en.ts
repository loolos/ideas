// English text for data.ts. Like the Chinese, it is an original summary of the novel;
// nothing is quoted from a translation. `contentFor(lang)` merges it with data.ts.

import type { Lang } from '../../shared/i18n';
import { DAYS, EGGS, EPILOGUE, PROLOGUE, THINGS, verdict, type Chapter, type Day, type Egg, type Thing } from './data';

type ThingText = Pick<Thing, 'name' | 'clues' | 'label' | 'story'>;

const THINGS_EN: Record<string, ThingText> = {
  cow: {
    name: 'Cow',
    clues: ['Every household in town keeps one.', 'Someone has to see to it every single morning.', 'It wears the longest label in the book, which even spells out what it is for.'],
    label: 'This is the cow. Milk her every morning, boil the milk and mix it with coffee.',
    story:
      'Later people forgot not only what things were called but also what they were for, so the labels grew longer and longer. The one hung round the cow’s neck went all the way from milking to making coffee with milk, and became the most famous label in the book.',
  },
  anvil: {
    name: 'Anvil',
    clues: ['A heavy block of iron in the silver workshop.', 'Metal rests on it while it is hammered.', 'The first thing in town whose name was forgotten.'],
    label: 'This is the anvil. Silver goes on it to be hammered.',
    story:
      'Aureliano was at work in the shop when he suddenly could not recall what the lump of iron beside him was called. Once his father told him, he wrote the name on a slip of paper and stuck it to the base. It was the first label in Macondo.',
  },
  clock: {
    name: 'Clock',
    clues: ['It hangs on the wall and never stops ticking.', 'In a town where nobody sleeps, only it still says “a day has gone by”.', 'It got its name written on at the same time as the table, chair, door, bed and pot.'],
    label: 'This is the clock. It tells you what time it is.',
    story:
      'Once Aureliano had his idea, he took a little brush dipped in ink and wrote the name on everything in the house: table, chair, clock, door, wall, bed, pot. With nobody sleeping, day and night ran together, and only the clock still counted the hours.',
  },
  candy: {
    name: 'Candy animals',
    clues: ['Sweet, and shaped like little roosters and fish.', 'The lady of the house makes them to sell in the street.', 'The plague was hidden inside them and sold into every home.'],
    label: 'These are candy animals. Úrsula makes them to sell.',
    story:
      'Úrsula’s candy animals were a good little business for the family. But the insomnia was hiding in the sugar, and every child and grown-up who ate them caught it. That is how the plague spread from the Buendía house to the whole town.',
  },
  bones: {
    name: 'Sack of bones',
    clues: ['A canvas sack that clacks whenever it moves.', 'Inside are the remains of a married couple.', 'It came into the house with a little girl who would not speak.'],
    label: 'These are Rebeca’s parents’ bones. They must be buried properly.',
    story:
      'Rebeca arrived carrying this sack, which held her parents’ bones and clacked wherever she went. The family never got round to burying them, and the clacking kept turning up around the house until, many years later, they were finally laid in the ground.',
  },
  chair: {
    name: 'Little rocking chair',
    clues: ['A small piece of wooden furniture.', 'An orphan girl brought it along and sat in it silently, sucking her finger.', 'It came through the door together with the clacking sack.'],
    label: 'This is Rebeca’s rocking chair. She loves to sit in it.',
    story:
      'When Rebeca first came she ignored everyone, curled up in the little rocking chair she had brought, sucking her finger and watching the people in the house. It took the family a long time to get her to speak.',
  },
  bell: {
    name: 'Little bell',
    clues: ['Strangers must ring it as they enter town.', 'Its sound tells townspeople that a healthy person is coming.', 'The way the town shut itself off from the world.'],
    label: 'This is the bell. Strangers ring it when they come into town.',
    story:
      'To keep the sickness from spreading, the town closed itself off. Travellers passing through had to ring a little bell as they came in, so the sick would know a healthy person was near. Later Melquíades also walked in ringing one.',
  },
  capon: {
    name: 'The capon story',
    clues: ['A game the sleepless townspeople played together.', 'The storyteller only ever asks one question: “Do you want me to tell it?”', 'Answer yes and you are wrong; answer no and you are wrong too. The story never begins.'],
    label: 'This is the capon story. It never ends.',
    story:
      'To fill the endless nights, people invented a game with no end: one person asks whether you want to hear the story of the capon, and whether you say yes, no or nothing at all, he says that is not what he asked and starts the question over. A whole night could go round like that.',
  },
  macondo: {
    name: '“Macondo” sign',
    clues: ['It stands at the edge of town, by the road into the swamp.', 'What it says is the name of this very place.', 'It is there in case people forget even where they live.'],
    label: 'MACONDO (this is the name of our town)',
    story: 'A big sign went up by the road at the edge of town, where it leads into the swamp, bearing the town’s name. If people ever forgot where they lived, at least the sign would remember.',
  },
  god: {
    name: '“God exists”',
    clues: ['It hangs in the most visible spot on the main street, bigger than the one at the edge of town.', 'It is not the name of anything, but a statement of faith.', 'People were afraid they might forget even what they believed.'],
    label: 'GOD EXISTS',
    story: 'An even bigger sign hung over the main street: “God exists”. Afraid they would forget their faith too, people wrote it down and put it where everyone would see it. It is one of the most memorable images in the book.',
  },
  machine: {
    name: 'Memory machine',
    clues: ['A huge spinning dictionary hung with thousands of cards.', 'The idea: turn it once every morning and review everything you have learned in your life.', 'The town’s founder is busy building it.'],
    label: 'This is the memory machine. Turn it once every morning.',
    story:
      'José Arcadio Buendía meant to fight forgetting with it: write everything he knew on thousands of cards, hang them on a spindle, and give it a turn every morning to remember it all. Before the machine was finished, Melquíades arrived.',
  },
  founder: {
    name: 'José Arcadio Buendía',
    clues: ['He led the people who built this town.', 'Obsessed with magnets, magnifying glasses and alchemy, always tinkering in his laboratory.', 'He leads the labelling of the whole town and is building a spinning dictionary.'],
    label: 'This is José Arcadio Buendía. He founded Macondo.',
    story:
      'The founder of Macondo, a restless inventor. When the plague came he led the labelling of the town and set out to build the memory machine. Years later he would lose his mind and spend the rest of his life tied to the chestnut tree in the yard.',
  },
  ursula: {
    name: 'Úrsula',
    clues: ['The wife of the town’s founder.', 'Hard-working and practical; she is the one who really holds the family together.', 'She earns money making sweets to sell in the street.'],
    label: 'This is Úrsula. She runs the whole house.',
    story:
      'For a hundred years she was the one who truly held the Buendía family together. She lived past a hundred, watching her descendants repeat the same names and the same mistakes. Her candy animals unknowingly sold the plague to the whole town.',
  },
  aureliano: {
    name: 'Aureliano',
    clues: ['The family’s second son, quiet and withdrawn.', 'He spends all day in the workshop making silverwork.', 'He came up with writing names on slips of paper and sticking them on.'],
    label: 'This is Aureliano. He makes silverwork.',
    story:
      'Labelling was his idea. Later he became the book’s most famous character, Colonel Aureliano Buendía, who led thirty-two uprisings and lost every one. In old age he shut himself in his workshop making little gold fish, melting them down and making them again.',
  },
  rebeca: {
    name: 'Rebeca',
    clues: ['An orphan girl sent to the family at eleven.', 'She does not speak and secretly eats earth and whitewash from the walls.', 'The plague came with her.'],
    label: 'This is Rebeca, our adopted daughter.',
    story:
      'She came to the Buendía house with a sack of her parents’ bones and a little rocking chair, and was taken in as a daughter of the family. As she grew up, a lifetime of jealousy, love and hate grew between her and the other daughter of the house.',
  },
  visitacion: {
    name: 'Visitación',
    clues: ['The family’s Indigenous servant.', 'Once royalty in the Guajira, she fled her homeland to escape exactly this sickness.', 'She was the first to see the plague in the orphan’s eyes.'],
    label: 'This is Visitación. She knows this sickness.',
    story:
      'She and her brother had been a princess and prince of the Guajira, and fled the insomnia in their homeland, ending up in Macondo. When the sickness caught up with her she did not run again but stayed to care for the family. She was the one who told everyone the worst part was not the sleeplessness but the forgetting.',
  },
  cataure: {
    name: 'Cataure',
    clues: ['The Indigenous servant’s brother, also an exiled prince.', 'The moment he heard that sickness had arrived, he left without waiting for dawn.', 'His sister stayed. He did not.'],
    label: 'This is Cataure, the servant’s brother.',
    story:
      'He fled the Guajira together with his sister. Once he was sure the insomnia had followed them to Macondo, he left the house that same night. His sister said the sickness would catch up with you at the ends of the earth, so she would not run.',
  },
  pilar: {
    name: 'Pilar Ternera',
    clues: ['The woman in town who reads fortunes in cards.', 'She had children with both of this family’s sons.', 'When the plague was at its worst, she used the cards to read the past instead of the future.'],
    label: 'This is Pilar. Her cards can tell you the past.',
    story:
      'She was tangled up with the Buendías all her life and outlived nearly everyone. At the height of the insomnia she used her cards to tell people things like: your father was the dark man who came in early April, your mother the woman with a gold ring on her left hand.',
  },
  amaranta: {
    name: 'Amaranta',
    clues: ['The youngest daughter of the family, still small during the plague.', 'Raised by the Indigenous servant, she learned the Guajiro language first.', 'Grown up, she never married, and wove her own burial shroud with her own hands.'],
    label: 'This is Amaranta, the little daughter of the house.',
    story:
      'She and her nephew Arcadio were raised by Visitación and spoke Guajiro before Spanish. When she grew up she and Rebeca fell for the same man, and her jealousy burned for the rest of her life.',
  },
  arcadio: {
    name: 'Arcadio',
    clues: ['The family’s little grandson, raised as one of the children of the house.', 'His real mother is the woman who reads cards, though he does not know it.', 'Raised by the Indigenous servant alongside his young aunt.'],
    label: 'This is Arcadio, the little grandson.',
    story:
      'He was the son of the eldest boy, José Arcadio, and Pilar, and never knew where he came from. During the war he was put in charge of Macondo, became a petty tyrant, and was finally shot by the enemy.',
  },
  melquiades: {
    name: 'Melquíades',
    clues: ['The old gypsy who used to come to town every March.', 'He brought wonders like magnets, magnifying glasses and false teeth.', 'Everyone thinks he died long ago.'],
    label: 'This is Melquíades, our old gypsy friend.',
    story:
      'He was the family’s oldest friend, bringing the marvels of the outside world into Macondo one by one. Word was that he had died far away. Whether the town still knows him when he returns is up to you.',
  },
};

const PROLOGUE_EN: Chapter[] = [
  {
    title: 'Macondo',
    paragraphs: [
      'One Hundred Years of Solitude tells the story of a small town called Macondo, and of the seven generations of the Buendía family who founded it, over a hundred years.',
      'When the town was new it had about twenty houses by a clear river. The founder, José Arcadio Buendía, lived there with his wife Úrsula and their children. Every March, gypsies came bringing wonders like magnets, magnifying glasses and ice, led by an old man called Melquíades.',
    ],
  },
  {
    title: 'How the plague came',
    paragraphs: [
      'One day someone brought an eleven-year-old orphan, Rebeca, to the Buendía house. She carried a sack of her parents’ bones and a little rocking chair. She did not speak, and secretly ate earth.',
      'The family’s Indigenous servant, Visitación, looked into her eyes and was terrified: it was the sickness she had fled her homeland to escape. The insomnia plague.',
      'People who catch it never sleep again and never feel tired. The truly frightening part comes later: after long enough awake, you slowly forget the names of things, then what they are for, then who the people around you are, and in the end who you are yourself.',
    ],
  },
  {
    title: 'How to play',
    paragraphs: [
      'Everything in town is growing blurry. Things and people without a written name look like nothing but fog. Tap one, read its features, work out what or who it is, and write its name. Each try costs a drop of ink, and a wrong name wastes it.',
      'Name it right and it gets a label, and you learn its story in the book. Anything without a label is forgotten a little more each night; forget it completely and it can never be recognised again.',
      'There are six nights, and each night’s forgetting is a little different; every dawn tells you what to guard against. Hold out to the end and see how much of the town’s memory you can save. Some related people and things unlock easter eggs with their stories when they are recognised together on the right day.',
    ],
  },
];

const DAYS_EN: Array<Pick<Day, 'title' | 'paragraphs' | 'rule'>> = [
  {
    title: 'Day 1: Nobody sleeps',
    paragraphs: [
      'At first nobody worried. No sleep meant more time to get things done. Úrsula’s candy animals went out to the street as usual, and the insomnia went into every home with them.',
      'Visitación’s brother Cataure heard the sickness had come and was gone before dawn.',
    ],
    rule: 'Tonight: forgetting falls on 5 random unlabelled things or people.',
  },
  {
    title: 'Day 2: The capon story',
    paragraphs: [
      'In the workshop, Aureliano suddenly could not recall what the anvil was called, and so the first label was made.',
      'At night, with nobody sleeping, people gathered to play “the capon story”, a story that can never begin. They talked and talked, and somewhere along the way forgot who they were talking to.',
    ],
    rule: 'Tonight: forgetting only goes after people. Every unlabelled person fades a little; things are safe.',
  },
  {
    title: 'Day 3: Labels everywhere',
    paragraphs: [
      'José Arcadio Buendía had the whole town follow Aureliano’s idea, and every household was writing. Strangers had to ring a little bell to come in. “Macondo” went up at the edge of town, and “God exists” over the main street.',
    ],
    rule: 'The whole town is writing today: you get 2 extra drops of ink. Tonight: forgetting only goes after things, and every unlabelled thing fades a little.',
  },
  {
    title: 'Day 4: The words start to fade',
    paragraphs: [
      'The labels worked for a while, but slowly people forgot how to read them. The cow’s label kept getting longer, and fewer and fewer people could make sense of it.',
    ],
    rule: 'Tonight: everything unlabelled fades a little, and 3 labels will fade and need retracing tomorrow.',
  },
  {
    title: 'Day 5: Pilar’s cards',
    paragraphs: [
      'Pilar Ternera stopped reading the future in her cards and began reading the past, telling people who their parents were. Amaranta and Arcadio stayed close to Visitación, speaking more Guajiro than Spanish.',
    ],
    rule: 'Pilar reads the cards for you: only 2 choices each time today. Tonight: everything unlabelled fades a little, and 3 labels fade.',
  },
  {
    title: 'Day 6: The memory machine',
    paragraphs: [
      'José Arcadio Buendía’s memory machine began to turn: a dictionary hung with thousands of cards. This morning it helped everyone go over what they still remembered.',
    ],
    rule: 'Memory machine: at dawn, everything not yet fully forgotten got a little memory back. Tonight is the last night, and everything unlabelled fades a little.',
  },
];

const EPILOGUE_EN: Chapter[] = [
  {
    title: 'Melquíades returns',
    paragraphs: [
      'On the sixth night, a thin old man with a suitcase walked into town ringing a bell. José Arcadio Buendía no longer recognised him.',
      'The old man opened his case and gave him a little bottle of softly coloured potion to drink. Memory lit up like a lamp: this was Melquíades, the old gypsy friend everyone thought had died long ago.',
      'He had indeed died, but he could not bear the loneliness of death and had come back. The potion was shared around the town, and the insomnia was cured.',
    ],
  },
  {
    title: 'What happened next',
    paragraphs: [
      'Melquíades settled into the Buendía house, writing on parchments nobody could read in a little room of his own.',
      'Aureliano became a colonel and fought for twenty years; Arcadio was shot; Rebeca and Amaranta fell for the same man; Úrsula lived past a hundred and watched the family repeat the same names, generation after generation.',
      'A hundred years later, the last Aureliano of the family finally deciphered the parchments: the family’s whole fate had been written there all along. As he read the last line, a hurricane wiped Macondo off the face of the earth.',
      'The insomnia plague is only a short episode in the novel, but it is the whole book in miniature: a family and a town forever forgetting, forever repeating themselves.',
    ],
  },
];

function verdictEn(saved: number, total: number): { title: string; text: string } {
  if (saved === total)
    return { title: 'Macondo is whole', text: 'You saved every thing and every person. When Melquíades arrived, the town still remembered his name.' };
  if (saved >= total * 0.75)
    return { title: 'Most of it remains', text: 'A few things turned into question marks, but the bones of the town are still there. One sip of the potion brought back the rest.' };
  if (saved >= total * 0.4)
    return { title: 'The fog thickens', text: 'Only half of Macondo can still be recognised. Luckily Melquíades came in time.' };
  return { title: 'Almost all forgotten', text: 'The townspeople stare blankly at question marks. Melquíades’s potion had to bring everything back from scratch.' };
}

const EGGS_EN: Record<string, Pick<Egg, 'title' | 'hint' | 'paragraphs'>> = {
  sweet: {
    title: 'A sweet plague',
    hint: 'On day 1, recognise the woman who makes the candy, and her candy.',
    paragraphs: [
      'Children lined up first thing in the morning for Úrsula’s candy roosters and candy fish. She had no idea the insomnia was hiding in the sugar. For those few days, the town swallowed forgetting along with its sweets.',
      'Later that trade carried the whole family: with money saved from selling candy, Úrsula enlarged the house into the biggest in town.',
    ],
  },
  anvil: {
    title: 'The first label',
    hint: 'By day 2, have the anvil and the man who uses it every day both recognised.',
    paragraphs: [
      'Aureliano could not recall the anvil’s name, asked his father, wrote it on a slip of paper and stuck it on. A few days later he noticed the names of almost everything in the workshop slipping away.',
      'He did not panic. He came up with a plan: write everything down. And so a quiet silversmith became the first person in town to fight back against forgetting.',
    ],
  },
  princes: {
    title: 'The prince and princess of the Guajira',
    hint: 'Recognise the sister and brother who fled the Guajira.',
    paragraphs: [
      'The two were heirs to a tribe in the Guajira. When the insomnia swallowed their kingdom they gave up the throne and fled all the way to Macondo, where they became servants.',
      'The day the sickness caught up with them, the brother left that night, but the sister stayed. Wherever you run, she said, this sickness follows, so she would rather stay by this family.',
    ],
  },
  bones: {
    title: 'The clacking sack',
    hint: 'Recognise the orphan girl and the two things she brought with her.',
    paragraphs: [
      'Rebeca also came with a letter saying she was a distant relative of Úrsula, but nobody could remember any such relative.',
      'Úrsula slowly cured her habit of eating earth with orange juice laced with rhubarb. The sack of bones clacked around the house for many years before it was finally given a proper burial.',
    ],
  },
  guajiro: {
    title: 'The first language',
    hint: 'Recognise the two small children and the woman who raised them.',
    paragraphs: [
      'Amaranta and Arcadio were raised by Visitación. With her they drank lizard broth and ate spider eggs, and learned Guajiro before Spanish, without Úrsula ever noticing.',
      'When the insomnia came, these two children were the least frightened in the house: they already lived in a little world the grown-ups could not understand.',
    ],
  },
  mother: {
    title: 'The mother he never knew',
    hint: 'On the day Pilar reads the cards, have her and her son both recognised.',
    paragraphs: [
      'Arcadio never knew that Pilar was his real mother. When he grew up, he even became infatuated with her.',
      'Horrified, Pilar paid a girl called Santa Sofía de la Piedad to go to him in her place. That girl later bore his children, and the Buendía line continued through her.',
    ],
  },
  ice: {
    title: 'The afternoon they saw ice',
    hint: 'Recognise the town’s founder and his old gypsy friend.',
    paragraphs: [
      'Melquíades gave José Arcadio Buendía a whole alchemy laboratory, and tied his heart to the world beyond the swamp.',
      'Later the gypsies brought ice, and he paid for his children to touch it, calling it the greatest invention of the age. The novel opens on that afternoon: years later, standing before a firing squad, Colonel Aureliano Buendía thinks back to the afternoon his father brought him to see ice for the first time.',
    ],
  },
  rivals: {
    title: 'The same man',
    hint: 'Recognise the two daughters of the house.',
    paragraphs: [
      'Many years later, an Italian technician called Pietro Crespi came to install a pianola, and Rebeca and Amaranta both fell in love with him.',
      'The two fought over him for years. In the end Rebeca married someone else, and Amaranta turned him down, regretted it all her life, and kept her burned hand wrapped in a black bandage until she died.',
    ],
  },
  bell: {
    title: 'The traveller with the bell',
    hint: 'On the last day, still remember the old gypsy and the thing strangers ring to enter town.',
    paragraphs: ['On the last day you remembered him, and the bell too.', 'Listen closely tonight: an old man with a suitcase will walk into Macondo, ringing a bell.'],
  },
};

export interface Content {
  things: Thing[];
  prologue: Chapter[];
  days: Day[];
  epilogue: Chapter[];
  eggs: Egg[];
  verdict: (saved: number, total: number) => { title: string; text: string };
}

const ZH: Content = { things: THINGS, prologue: PROLOGUE, days: DAYS, epilogue: EPILOGUE, eggs: EGGS, verdict };

const EN: Content = {
  things: THINGS.map((t) => ({ ...t, ...THINGS_EN[t.id] })),
  prologue: PROLOGUE_EN,
  days: DAYS.map((d, i) => ({ ...d, ...DAYS_EN[i] })),
  epilogue: EPILOGUE_EN,
  eggs: EGGS.map((e) => ({ ...e, ...EGGS_EN[e.id] })),
  verdict: verdictEn,
};

/** All game text in the given language; ids and rules are the same in both. */
export function contentFor(lang: Lang): Content {
  return lang === 'en' ? EN : ZH;
}
