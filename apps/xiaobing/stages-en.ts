// English text for the stages in stages.ts, in the same order. Only the words live here;
// maps, units and numbers stay in stages.ts. `stagesFor(lang)` merges the two.

import type { Lang } from '../../shared/i18n';
import { STAGES, type Stage } from './stages';

interface StageText {
  year: string;
  event: string;
  name: string;
  faction: string;
  story: string[];
  ending: string[];
  intro: string;
  /** Ally names, same order as stage.allies. */
  allies?: string[];
  /** Trigger name and log line, same order as stage.triggers. */
  triggers?: Array<{ name: string; text: string }>;
}

const EN: StageText[] = [
  {
    year: '184 AD',
    event: 'Yingchuan · Yellow Turban Rebellion',
    name: 'The Pot',
    faction: 'Yellow Turban',
    story: [
      'The Yellow Turbans have risen and the realm is in chaos. Cavalry Commandant Cao Cao marches to Yingchuan to put them down.',
      'You are Ah Niu from Qiao county. It is your third day in the army and you still can’t hold a spear straight. Your squad leader, Old Zhou, gives you an “important” job: guard the big porridge pot by the cook tent.',
      'At midnight two starving Yellow Turbans sneak into camp. They are not after the general’s tent. They are after your porridge.',
    ],
    ending: [
      'You chased the Yellow Turbans off, and the pot never tipped over.',
      'The next day news of victory arrives: the imperial army has crushed the Yellow Turbans at Yingchuan. Everyone says General Cao is a military genius.',
      'Nobody mentions the pot. Only Old Huang the cook gives you an extra half ladle of porridge.',
    ],
    intro: 'Two Yellow Turbans are after the porridge! Tap a lit cell to move, then press Attack when you are next to them. If you get hurt, have some porridge (the pot on the right).',
    triggers: [{ name: 'Porridge pot', text: 'You gulp down a big bowl of hot porridge and feel strong again.' }],
  },
  {
    year: '190 AD',
    event: 'Bian River · Campaign against Dong Zhuo',
    name: 'The Lost Shoe',
    faction: 'Xiliang',
    story: [
      'The warlords unite against Dong Zhuo. The others sit drinking at Suanzao; only General Cao marches west, and at the Bian River he runs into Dong Zhuo’s general Xu Rong.',
      'It is a crushing defeat. They say General Cao’s horse was shot from under him, and Cao Hong gave him his own.',
      'You have no horse to give. You lost one straw sandal in the rout and limped into the woods, but Xiliang soldiers are searching the trees.',
    ],
    ending: [
      'You find your sandal hanging in a tree. Nobody knows who put it there.',
      'Back in camp everyone repeats Cao Hong’s words, “The realm can do without me, but not without you,” and they all weep.',
      'You weep too, because you have three blisters on your foot.',
    ],
    intro: 'Xiliang soldiers are searching the woods. Standing in forest or on hills cuts the damage you take. Squad leader Old Zhou (in yellow) is with you and acts on his own.',
    allies: ['Old Zhou'],
  },
  {
    year: '194 AD',
    event: 'Puyang · Battle with Lü Bu',
    name: 'Picking Up Arrows',
    faction: 'Lü Bu’s',
    story: [
      'While Lord Cao campaigns in Xu province, Lü Bu seizes Yan province behind his back. The army turns around and fights Lü Bu to the death at Puyang.',
      'Too many archers have fallen. Old Zhou shoves a bow into your hands: “Can you draw one?” You say yes. You have only ever used a slingshot.',
      'Lü Bu’s men are charging straight at you.',
    ],
    ending: [
      'You loosed twelve arrows. Three hit, and one of those hit your own side’s flagpole.',
      'That night fire broke out in Puyang. Lord Cao burned his left hand, fell from his horse and barely escaped capture by Lü Bu.',
      'You saw none of it. The quartermaster said arrows must be collected, so you spent the whole night picking them up under the walls.',
    ],
    intro: 'This time you are an archer! You can shoot enemies 2–3 cells away, but up close you only have a short knife. Keep them off you. Kick over the oil jar to light a wall of fire in front of the stone wall; wait until the enemies reach that row.',
    triggers: [{ name: 'Oil jar', text: 'You kick over the oil jar and a wall of fire flares up before the stone wall!' }],
  },
  {
    year: '197 AD',
    event: 'Wancheng · Zhang Xiu’s revolt',
    name: 'Cured Pork',
    faction: 'Zhang Xiu’s',
    story: [
      'Zhang Xiu surrenders at Wancheng. Lord Cao is delighted and feasts for days.',
      'The camp gossips that Lord Cao has taken a fancy to Zhang Ji’s widow. Old Zhou tells everyone to talk less and work more.',
      'At midnight Zhang Xiu suddenly revolts and the camp goes up in flames. Old Huang shoves a cart of cured pork at you: “Get it across the river. The meat lives, you live!”',
    ],
    ending: [
      'The pork cart made it across the river without losing a single piece.',
      'Only at dawn did you learn that General Dian Wei died holding the camp gate alone, and Lord Cao’s eldest son Cao Ang never came back. Lord Cao wept for Dian Wei before the camp.',
      'Nobody felt like eating meat that night. You quietly left the best piece at the camp gate.',
    ],
    intro:
      'Zhang Xiu has revolted and his men are right behind you! Push the pork cart over the bridge, then step on the blade marker at its south end to cut it: anyone on the bridge falls into the river. After that they can only wade across the ford on the left, one cell a turn, taking extra damage while in the water.',
    triggers: [{ name: 'Cut the bridge', text: 'You swing the blade and cut the bridge ropes. The planks crash into the river!' }],
  },
  {
    year: '198 AD',
    event: 'Xiapi · White Gate Tower',
    name: 'The Rope',
    faction: 'Lü Bu’s',
    story: [
      'Lü Bu is besieged in Xiapi. Lord Cao breaks the banks of the Yi and Si rivers to flood the city, and the land outside turns into a lake.',
      'You are sent out as an archer again, to guard a gap in the levee. Old Zhou says: “Last time you hit the flagpole. Aim better this time.”',
      'Chen Gong sends men out at night to dig through the levee.',
    ],
    ending: [
      'The levee held. Soon after, the people inside tied up Chen Gong and opened the gates.',
      'On White Gate Tower, Lü Bu, bound hand and foot, kept shouting, “The ropes are too tight, loosen them a little!”',
      'The rope they tied him with was the one you handed up. It was the only thing you did that day, and Old Zhou said you could brag about it for the rest of your life.',
    ],
    intro: 'Only two gaps in the levee let people through. Hold them and shoot while the enemies bunch up. Below the left gap is a sluice gate: pull it open when enemies crowd into the left gap. The man in front carries a shield: it faces the way he walks, and arrows into it do only 30% damage. Wait until he is out of the gap, then shoot him from the side.',
    triggers: [{ name: 'Sluice gate', text: 'You pull open the sluice gate and the river pours into the left gap!' }],
  },
  {
    year: '200 AD',
    event: 'Guandu · Burning of Wuchao',
    name: 'The Hay',
    faction: 'Yuan',
    story: [
      'The standoff at Guandu has lasted half a year. Yuan Shao has more men and grain; Cao’s army is running out of food, and Old Huang’s porridge gets thinner every day.',
      'A man called Xu You defects from Yuan’s camp, and Lord Cao rushes out to greet him without even putting on his shoes. The next night the army, flying Yuan banners, raids Wuchao.',
      'Your job is to carry a big bundle of hay for kindling at the very back. You fall behind and run straight into a Yuan cavalry patrol.',
    ],
    ending: [
      'By the time you reached Wuchao with your hay, the whole place was already a sea of flames. Nobody needed it.',
      'Yuan Shao’s grain was all gone. Guandu was a great victory and the whole realm was shaken.',
      'Old Huang later used that hay for his fire and cooked the thickest porridge you had since joining up.',
    ],
    intro: 'Yuan’s cavalry is fast. Stand in the village to heal and press Guard to take their charge. You carry the hay: step on the hay marker to set fire to the area ahead of it. The wind blows north today: the fire spreads one cell north each round, straight at Yuan’s men. Nobody can walk through burning cells, and anyone in the fire is burned every round.',
    triggers: [{ name: 'Hay', text: 'You light the hay on your back and throw it ahead. The wind spreads the fire wide!' }],
  },
  {
    year: '207 AD',
    event: 'White Wolf Mountain · Campaign against the Wuhuan',
    name: 'Old Jujube',
    faction: 'Wuhuan',
    story: [
      'Lord Cao marches north against the Wuhuan. After hundreds of miles of empty mountain roads, the army runs into Wuhuan horsemen at White Wolf Mountain.',
      'There are not enough horses to go round. The groom hands you an old red horse with missing teeth: “Old Jujube has been in the army longer than you.”',
      'General Zhang Liao leads the vanguard down the mountain. You and Old Jujube must chase off the Wuhuan raiding the baggage on the slope.',
    ],
    ending: [
      'General Zhang Liao cut down the Wuhuan chieftain Tadun in battle, and more than two hundred thousand people surrendered.',
      'Old Jujube charged once, then stood on the slope eating grass for half a day and would not budge.',
      'On the way home, Master Guo Jia fell gravely ill. You led Old Jujube the whole way, carrying medicine for the physicians.',
    ],
    intro: 'This time you ride! You move 4 cells at once. When an enemy is in the same row or column, press Charge. A rider from Zhang Liao’s troop (in yellow) helps you. There are loose rocks on the hill.',
    allies: ['Zhang Liao’s rider'],
    triggers: [{ name: 'Loose rocks', text: 'Old Jujube kicks loose the rocks on the slope and they crash down the hill!' }],
  },
  {
    year: '208 AD',
    event: 'Red Cliffs · Retreat by Huarong Road',
    name: 'Filling the Road',
    faction: 'Sun-Liu',
    story: [
      'Red Cliffs. When the southeast wind rises, every warship on the river catches fire.',
      'Lord Cao leads what is left of the army along Huarong Road. It is all deep mud and the horses sink in. The order comes down: the old and weak carry straw to fill the road.',
      'Old Zhou follows behind you, coughing. You walk at the front with your straw, and archers rise from ambush on both sides of the trail.',
    ],
    ending: [
      'The road was filled and the army got through. Men at the back said a red-faced general with a long beard stood blocking the road with his blade, then for some reason let them pass.',
      'You saw nothing. You only remember that the sunset was very red that day.',
      'Old Zhou never made it out of Huarong Road. You hung his helmet on the tip of your spear.',
    ],
    intro: 'Archers in ambush block the trail. It is narrow, so only one enemy can come at you at a time. Old Zhou is coughing badly but still follows you. Half a sack of rations lies in the mud on the left. Behind you, the Red Cliffs fire is coming up on the southeast wind: the left side will soon be ablaze, so grab the rations early.',
    allies: ['Old Zhou'],
    triggers: [{ name: 'Rations', text: 'You find half a sack of rations in the mud and share it with Old Zhou.' }],
  },
  {
    year: '211 AD',
    event: 'Tong Pass · The cut beard and the cast-off robe',
    name: 'The Red Robe',
    faction: 'Xiliang',
    story: [
      'Tong Pass. Ma Chao charges in with the Xiliang cavalry, shouting as he chases: “The one in the red robe is Cao Cao!”',
      'Lord Cao throws off his red robe. Then he hears “The one with the long beard is Cao Cao!” and simply cuts off his beard with his sword.',
      'You see none of this. Riding Old Jujube at the back, you only see a red robe float down from the sky and land right in your arms. A Xiliang officer rides at you with his men: he thinks you are Cao Cao.',
    ],
    ending: [
      'You knocked the Xiliang officer off his horse, and the red robe is still in your arms.',
      'You took it back to headquarters. Lord Cao stroked his short beard and laughed: “This robe has been with me for years. Reward him!” You got a bolt of cloth.',
      'Old Jujube did not live to see another winter. You made a new pair of shoes from the cloth. Many years later you went home to Qiao to farm, and your grandson asked what great deeds you did in the war. You thought about it: “I guarded a pot.”',
    ],
    intro: 'You are riding Old Jujube, and the Xiliang officer thinks you are Cao Cao! Pick your moment and Charge. A shieldman guards the officer: charging into his shield does only 30% damage, so hit them from the side or behind.',
  },
];

/** The stages with their words in the given language. */
export function stagesFor(lang: Lang): Stage[] {
  if (lang !== 'en') return STAGES;
  return STAGES.map((s, i) => {
    const t = EN[i];
    if (!t) return s;
    return {
      ...s,
      year: t.year,
      event: t.event,
      name: t.name,
      faction: t.faction,
      story: t.story,
      ending: t.ending,
      intro: t.intro,
      allies: s.allies?.map((a, j) => ({ ...a, name: t.allies?.[j] ?? a.name })),
      triggers: s.triggers?.map((g, j) => ({ ...g, ...t.triggers?.[j] })),
    };
  });
}
