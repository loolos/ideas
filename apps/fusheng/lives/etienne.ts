import { tx } from '../../../shared/i18n';
import type { Life, Tally } from '../types';

// Hidden leanings: ren = humanity, sheng = career.
const has = (t: Tally, flag: string) => t.flags.includes(flag);

/** 艾蒂安·杜瓦尔, an invented staff officer who carries Napoleon's orders from Cairo to Waterloo. */
export const etienne: Life = {
  id: 'etienne',
  name: tx('艾蒂安·杜瓦尔', 'Étienne Duval'),
  role: tx('拿破仑手下的参谋', 'One of Napoleon’s staff officers'),
  era: tx('法国 · 1798—1815', 'France · 1798–1815'),
  intro: tx('你二十岁，字写得又快又清楚，因此进了参谋部。将军的命令，要经过你的笔才会变成枪声。', 'You are twenty and write fast and clearly, which got you onto the staff. The general’s orders pass through your pen before they turn into gunfire.'),
  theme: 'empire',
  cover: 'austerlitz',
  factLabel: tx('史实', 'History'),
  note: tx('艾蒂安是虚构的，他经过的战役、公报和命令都有史料可查。', 'Étienne is invented. The battles, bulletins and orders he lives through are documented.'),
  questions: [
    {
      title: tx('开罗的抉择', 'A choice in Cairo'),
      year: tx('1798 年', '1798'),
      place: tx('埃及·开罗', 'Egypt · Cairo'),
      age: 20,
      scene: 'cairo',
      text: tx('波拿巴将军占领了开罗。他带来的不只是军队，还有一百多位学者。参谋部、骑兵队和学者们都缺人手。', 'General Bonaparte has taken Cairo. He brought not only an army but over a hundred scholars. The staff, the cavalry and the scholars all need people.'),
      options: [
        {
          label: tx('跟学者去测量古迹', 'Measure the monuments with the scholars'),
          result: tx('你爬上大金字塔量石头，在缝里摸到一截磨断的旧绳子。老学者说，将来没人记得这场仗，会记得这些图。', 'You climb the Great Pyramid to measure its stones, and in a crack find a worn piece of old rope. The old scholar says one day no one will remember this war, but they will remember these drawings.'),
          effects: { ren: 1 },
          flag: 'notes',
          memo: 'scholar',
        },
        {
          label: tx('留在参谋部抄命令', 'Stay with the staff and copy orders'),
          result: tx('贝尔蒂埃将军看了你的字，点点头。你从此睡在地图旁边。', 'General Berthier looks at your handwriting and nods. From then on you sleep beside the maps.'),
          effects: { sheng: 2 },
        },
        {
          label: tx('去骑兵队当传令官', 'Join the cavalry as a messenger'),
          result: tx('你学会了在马上吃饭、睡觉和看地图。只是地图上常常没有水井。', 'You learn to eat, sleep and read maps on horseback. But the maps often leave out the wells.'),
          effects: { sheng: 1 },
          memo: 'horse',
        },
      ],
      fact: tx('远征的学者后来编成巨著《埃及记述》。罗塞塔石碑也在 1799 年被法军发现。', 'The scholars later published the great Description of Egypt. The French also found the Rosetta Stone, in 1799.'),
    },
    {
      title: tx('雅法的俘虏', 'Prisoners at Jaffa'),
      year: tx('1799 年 3 月', 'March 1799'),
      place: tx('奥斯曼帝国·雅法（今以色列）', 'Ottoman Empire · Jaffa (now Israel)'),
      age: 21,
      scene: 'jaffa',
      text: tx('雅法城破，两千多人已经投降。粮食不够，将军下令全部处决。命令要你誊写，再送到海边。', 'Jaffa has fallen and over two thousand men have surrendered. There isn’t enough food, and the general orders them all killed. You are to copy the order and take it to the beach.'),
      echoes: [
        { when: ['scholar'], text: tx('你刚从学者那边调回参谋部。', 'You have just been moved from the scholars back to the staff.') },
        { when: ['horse'], text: tx('你刚从骑兵队调回来抄写。', 'You have just been moved from the cavalry to a writing desk.') },
      ],
      options: [
        {
          label: tx('誊写，送去', 'Copy it and deliver it'),
          result: tx('你的字仍然很清楚。回来的路上，你一直听着海浪，不敢听别的。', 'Your handwriting is as clear as ever. On the way back you listen to the waves, and don’t dare listen to anything else.'),
          effects: { sheng: 2, ren: -2 },
          memo: 'jaffa',
        },
        {
          label: tx('请求换别人去送', 'Ask for someone else to take it'),
          result: tx('换了别人去送。长官没有责备你，只在本子上写了两个字：心软。', 'Someone else goes. Your superior doesn’t scold you. He only writes one word in his book: soft.'),
          effects: { ren: 1, sheng: -1 },
          memo: 'passed',
        },
        {
          label: tx('拖到天黑，盼着有人改主意', 'Delay until dark, hoping minds will change'),
          result: tx('没有人改主意。那一夜，你记下了能打听到的每一个数字。', 'No one changes his mind. That night you write down every number you can find out.'),
          effects: { ren: 2, sheng: -1 },
          flag: 'notes',
          memo: 'count',
        },
      ],
      fact: tx('处决持续了几天，人数从两千多到四千说法不一，至今仍受谴责。', 'The killing lasted several days. Accounts range from over two thousand to four thousand dead, and it is condemned to this day.'),
    },
    {
      title: tx('圣克卢的窗户', 'The windows of Saint-Cloud'),
      year: tx('1799 年 11 月', 'November 1799'),
      place: tx('法国·圣克卢（巴黎近郊）', 'France · Saint-Cloud (near Paris)'),
      age: 21,
      scene: 'brumaire',
      text: tx('你随将军回了国。议会里，议员们大喊「打倒独裁者」。鼓声响了，掷弹兵要进去清场。', 'You came home with the general. In the assembly the deputies shout, “Down with the dictator!” The drums beat, and grenadiers are going in to clear the hall.'),
      options: [
        {
          label: tx('跟着士兵冲进去', 'Rush in with the soldiers'),
          result: tx('大厅几分钟就空了，地上留着几件红袍。有人拍了拍你的肩膀。', 'The hall is empty in minutes, with a few red robes on the floor. Someone claps you on the shoulder.'),
          effects: { sheng: 2 },
        },
        {
          label: tx('守在门外，不进去', 'Stand at the door and don’t go in'),
          result: tx('你听见里面的喊声越来越小。共和国是什么时候没的，你说不准是哪一分钟。', 'You hear the shouting inside grow fainter. You couldn’t say in which minute the Republic ended.'),
          effects: { ren: 1 },
        },
        {
          label: tx('替跳窗的议员扶一把', 'Help the deputies climbing out of windows'),
          result: tx('一位老议员踩着你的肩膀下来，说：「年轻人，你站错了边。」', 'An old deputy steps down on your shoulder and says, “Young man, you are on the wrong side.”'),
          effects: { ren: 2, sheng: -1 },
          memo: 'deputy',
        },
      ],
      fact: tx('雾月政变中，士兵清空了五百人院，不少议员跳窗逃走。', 'In the coup of Brumaire, soldiers cleared the Council of Five Hundred, and many deputies escaped through the windows.'),
    },
    {
      title: tx('签名簿', 'The register'),
      year: tx('1804 年', '1804'),
      place: tx('法国·巴黎', 'France · Paris'),
      age: 26,
      scene: 'register',
      text: tx('波拿巴要当皇帝，全国投票。没有票箱，只有两本簿子，赞成或反对，都要签上名字。上司在旁边看着。', 'Bonaparte wants to be emperor, and the country votes. There are no ballot boxes, only two books, yes and no, and each needs your name. Your superior stands beside you.'),
      echoes: [
        { when: ['deputy'], text: tx('你想起那位踩着你肩膀跳窗的老议员。', 'You think of the old deputy who climbed down on your shoulder.') },
      ],
      options: [
        {
          label: tx('签赞成', 'Sign yes'),
          result: tx('你的名字挤在一长串名字里，很难找到。这正合你意。', 'Your name is squeezed into a long column and hard to find. Just as you wish.'),
          effects: { sheng: 2 },
          memo: 'yes',
        },
        {
          label: tx('签反对', 'Sign no'),
          result: tx('那一页几乎是空的。你的字写得太清楚，隔着桌子都能看见。', 'The page is almost empty. You write so clearly it can be read across the table.'),
          effects: { ren: 1, sheng: -2 },
          flag: 'no',
        },
        {
          label: tx('借口送信，躲开了', 'Slip away with a message to deliver'),
          result: tx('你在城外骑了一整天的马。回来时，有人已经替你签了赞成。', 'You ride around outside the city all day. When you return, someone has already signed yes for you.'),
          effects: { ren: 1 },
        },
      ],
      fact: tx('官方结果：赞成三百五十二万，反对两千五百多。一般认为数字动过手脚。', 'The official result: 3.52 million yes, some 2,500 no. It is generally thought the numbers were tampered with.'),
    },
    {
      title: tx('两万个淹死的人', 'Twenty thousand drowned'),
      year: tx('1805 年 12 月', 'December 1805'),
      place: tx('奥地利·奥斯特里茨（今捷克）', 'Austria · Austerlitz (now Czechia)'),
      age: 27,
      scene: 'austerlitz',
      text: tx('奥斯特里茨大胜。公报要写：两万敌军淹死在冰湖里。你刚从湖边回来，只看见几具尸体。', 'A great victory at Austerlitz. The bulletin is to say that twenty thousand enemies drowned in the frozen lakes. You have just come from the lakes, and saw only a few bodies.'),
      echoes: [
        { when: ['count'], text: tx('从雅法那一夜起，你就习惯自己记数。', 'Ever since that night in Jaffa you have kept your own count.') },
      ],
      options: [
        {
          label: tx('照写两万', 'Write twenty thousand, as told'),
          result: tx('巴黎为这一句欢呼。多年后，还有人向你打听那片湖。', 'Paris cheers that sentence. Years later people still ask you about the lake.'),
          effects: { sheng: 2, ren: -1 },
        },
        {
          label: tx('写上自己数到的数目', 'Write the number you counted'),
          result: tx('那一页被退回来重抄。你重抄了公报，把原来那页收进了皮包。', 'The page comes back to be redone. You rewrite the bulletin and put the first page in your bag.'),
          effects: { ren: 1, sheng: -1 },
          flag: 'notes',
        },
        {
          label: tx('写「许多人」，不写数字', 'Write “many”, without a number'),
          result: tx('长官自己拿笔添上了两万。他没有骂你，只说你不懂公报。', 'Your superior adds the twenty thousand himself. He doesn’t scold you, only says you don’t understand bulletins.'),
          effects: { ren: 1 },
        },
      ],
      fact: tx('第三十号公报真的写了两万。后来湖水抽干，只找到两具尸体。', 'The Thirtieth Bulletin really did say twenty thousand. When the ponds were later drained, only two bodies were found.'),
    },
    {
      title: tx('大雪', 'Snow'),
      year: tx('1807 年 2 月', 'February 1807'),
      place: tx('普鲁士·埃劳（今俄罗斯）', 'Prussia · Eylau (now Russia)'),
      age: 29,
      scene: 'eylau',
      text: tx('埃劳的雪大得看不见马头。奥热罗元帅的军团走偏了，正撞向俄军的大炮。你带着命令，也迷了路。', 'At Eylau the snow is so thick you can’t see your horse’s head. Marshal Augereau’s corps has lost its way and is marching into the Russian guns. You carry orders, and are lost too.'),
      echoes: [
        { when: ['horse'], text: tx('当年在马队学的认路本事，全用不上。', 'Nothing the cavalry taught you about finding a way is any use.') },
      ],
      options: [
        {
          label: tx('顺着炮声冲过去找他们', 'Ride to them, towards the guns'),
          result: tx('你找到时，整团的人已经倒在雪里，队形还是整齐的。你带回了三个活的。', 'When you find them, whole regiments lie in the snow, still in formation. You bring back three men alive.'),
          effects: { ren: 1, sheng: 1 },
          flag: 'brave',
        },
        {
          label: tx('停下，先把伤兵拖到树后', 'Stop and drag the wounded behind trees'),
          result: tx('命令没有送到。那天，送到也没有用了。有七个人记得你的脸。', 'The order never arrives. That day it would have been no use anyway. Seven people remember your face.'),
          effects: { ren: 2, sheng: -1 },
          memo: 'seven',
        },
        {
          label: tx('回去报告找不到路', 'Go back and report no way through'),
          result: tx('你说的是实话。司令部里人人都在说实话，没有人听。', 'You tell the truth. At headquarters everyone is telling the truth, and no one listens.'),
          effects: { sheng: 1 },
        },
      ],
      fact: tx('不到半小时，奥热罗军团死伤约五千人。内伊叹道：「多大的屠杀，毫无结果！」', 'In less than half an hour Augereau’s corps lost about five thousand men. Ney sighed, “What a massacre! And without result.”'),
    },
    {
      title: tx('一把剪刀', 'A pair of scissors'),
      year: tx('1808 年 5 月', 'May 1808'),
      place: tx('西班牙·马德里', 'Spain · Madrid'),
      age: 30,
      scene: 'madrid',
      text: tx('马德里起义被镇压了。命令说，带武器的一律枪决。你核对名单：有个裁缝学徒，他的「武器」是一把剪刀。', 'The rising in Madrid has been put down. The order says anyone with a weapon is to be shot. You check the list: there is a tailor’s apprentice whose “weapon” is a pair of scissors.'),
      echoes: [
        { when: ['jaffa'], text: tx('雅法的那道命令，也是你送去的。', 'It was you who carried the order at Jaffa, too.') },
        { when: ['passed'], text: tx('雅法那次，你请别人替你去了。这次没有别人。', 'At Jaffa you let someone else go. This time there is no one else.') },
      ],
      options: [
        {
          label: tx('把他的名字划掉', 'Cross out his name'),
          result: tx('你告诉卫兵抄错了一行。那孩子跑过街角时，剪刀还别在腰上。', 'You tell the guard a line was copied wrong. When the boy runs round the corner the scissors are still at his belt.'),
          effects: { ren: 3 },
        },
        {
          label: tx('照名单办', 'Follow the list'),
          result: tx('那晚山坡上点着一盏大灯笼。你后来再也没有进过裁缝店。', 'A large lantern burns on the hill that night. You never go into a tailor’s shop again.'),
          effects: { sheng: 2, ren: -2 },
        },
        {
          label: tx('去求将军改判', 'Ask the general to change the sentence'),
          result: tx('将军在吃晚饭，叫你等一等。你等到了天亮。', 'The general is at dinner and tells you to wait. You wait until dawn.'),
          effects: { ren: 1 },
        },
      ],
      fact: tx('第二天，数百人被枪决，有人只因身上带着剪刀或菜刀。戈雅画下了这一幕。', 'Hundreds were shot the next day, some only because they carried scissors or kitchen knives. Goya painted the scene.'),
    },
    {
      title: tx('烧桥的时刻', 'When to burn the bridge'),
      year: tx('1812 年 11 月', 'November 1812'),
      place: tx('俄国·别列津纳（今白俄罗斯）', 'Russia · Berezina (now Belarus)'),
      age: 34,
      scene: 'berezina',
      text: tx('从莫斯科撤退，到了别列津纳河。俄军快到了，命令八点半烧桥。对岸还有几千人，冻得不肯动。', 'On the retreat from Moscow you reach the Berezina. The Russians are close, and the bridges are to be burned at half past eight. Thousands are still on the far bank, too frozen to move.'),
      echoes: [
        { when: ['seven'], text: tx('你想起埃劳那七个从雪里拖出来的人。', 'You think of the seven you dragged out of the snow at Eylau.') },
      ],
      options: [
        {
          label: tx('劝工兵再等一等', 'Persuade the engineers to wait a little'),
          result: tx('多等的半个钟头里，过来了几百人。火点着时，你转过了身。', 'In the extra half hour several hundred come across. When the fire is lit, you turn away.'),
          effects: { ren: 2 },
        },
        {
          label: tx('准时点火', 'Light it on time'),
          result: tx('桥烧得很快。军团保住了。有人在对岸喊一个名字，听着像你的。', 'The bridge burns fast. The army is saved. On the far bank someone is shouting a name that sounds like yours.'),
          effects: { sheng: 2, ren: -1 },
        },
        {
          label: tx('跑回对岸，把人一个个喊起来', 'Run back over and wake them one by one'),
          result: tx('你喊哑了嗓子。最后跟你过桥的，有一个抱着鼓的孩子。', 'You shout yourself hoarse. The last to follow you over the bridge is a child with a drum.'),
          effects: { ren: 2, sheng: -1 },
          flag: 'brave',
        },
      ],
      fact: tx('负责架桥的埃布莱将军拖到九点前后才点火，想让掉队的人多过几个。', 'General Eblé, who built the bridges, held off lighting them until about nine so that more stragglers could cross.'),
    },
    {
      title: tx('他又回来了', 'He’s back'),
      year: tx('1815 年 3 月', 'March 1815'),
      place: tx('法国·巴黎', 'France · Paris'),
      age: 37,
      scene: 'laffrey',
      text: tx('皇帝退位后，国王只给你半份薪水。如今皇帝逃出小岛，正朝巴黎走来。你向国王宣过誓。', 'When the emperor abdicated, the king left you on half pay. Now the emperor has escaped his island and is marching on Paris. You have sworn an oath to the king.'),
      echoes: [
        { when: ['no'], text: tx('当年那本簿子上，你签的是反对。', 'In the register, years ago, you signed no.') },
        { when: ['yes'], text: tx('当年那本簿子上，你签的是赞成。', 'In the register, years ago, you signed yes.') },
      ],
      options: [
        {
          label: tx('连夜骑马去投奔他', 'Ride through the night to join him'),
          result: tx('他认出了你，叫对了你的名字。你忽然明白，大家为什么总是跟他走。', 'He recognises you and gets your name right. Suddenly you understand why everyone always follows him.'),
          effects: { sheng: 2 },
          flag: 'rejoin',
        },
        {
          label: tx('守着誓言，直到国王逃走', 'Keep your oath until the king flees'),
          result: tx('国王半夜坐车走了，没有告诉你们。你守着一座空宫殿，直到换旗。', 'The king leaves by carriage at midnight without telling you. You guard an empty palace until the flag is changed.'),
          effects: { sheng: -1, ren: 1 },
          memo: 'oath',
        },
        {
          label: tx('待在家里，等着看', 'Stay at home, wait and see'),
          result: tx('你修好了花园的篱笆。第三个星期，征召的信还是送来了。', 'You mend the garden fence. In the third week the call-up letter comes all the same.'),
          memo: 'garden',
        },
      ],
      fact: tx('内伊元帅答应国王，要把拿破仑关进铁笼带回来。不到一周，他也倒戈了。', 'Marshal Ney promised the king to bring Napoleon back in an iron cage. Less than a week later he changed sides too.'),
    },
    {
      title: tx('最后一道命令', 'The last order'),
      year: tx('1815 年 6 月 18 日', '18 June 1815'),
      place: tx('尼德兰·滑铁卢（今比利时）', 'Netherlands · Waterloo (now Belgium)'),
      age: 37,
      scene: 'waterloo',
      text: tx('滑铁卢。参谋长已换成苏尔特。皇帝要格鲁希的三万人赶回来，命令在你手里。路很远，敌人的骑兵在游荡。', 'Waterloo. Soult is chief of staff now. The emperor wants Grouchy’s thirty thousand men back, and the order is in your hands. The way is long, and enemy cavalry are about.'),
      echoes: [
        { when: ['oath'], text: tx('宫殿换旗以后，你又被叫回了参谋部。', 'After the flag was changed at the palace, you were called back to the staff.') },
        { when: ['garden'], text: tx('征召信把你从花园叫回了参谋部。', 'The call-up letter brought you from your garden back to the staff.') },
        { when: ['rejoin'], text: tx('他今天早上又叫了你的名字。', 'He called you by name again this morning.') },
      ],
      options: [
        {
          label: tx('抄三份，派三个人走三条路', 'Three copies, three riders, three roads'),
          result: tx('这是贝尔蒂埃教你的老办法。有一份送到了，只是已经太晚。', 'The old method Berthier taught you. One copy arrives, but too late.'),
          effects: { sheng: 1 },
        },
        {
          label: tx('照吩咐，派一个人去', 'Send one man, as you were told'),
          result: tx('那个年轻人向你敬礼，和你二十岁时一样快活。你没有再见到他。', 'The young man salutes, as cheerful as you were at twenty. You never see him again.'),
          effects: { ren: -1 },
        },
        {
          label: tx('自己上马去送', 'Mount up and take it yourself'),
          result: tx('你把皮包塞给文书，跑进了麦田。雨后的泥，一直溅到马肚子。', 'You give your bag to a clerk and ride into the wheat. After the rain, mud splashes up to the horse’s belly.'),
          effects: { ren: 1 },
          flag: 'ride',
        },
      ],
      fact: tx('格鲁希没能赶回来。拿破仑后来说：「要是贝尔蒂埃在，我不会遭此不幸。」', 'Grouchy did not come back in time. Napoleon later said that if Berthier had been there, he would not have met this misfortune.'),
    },
  ],
  endings: [
    {
      id: 'ride',
      title: tx('麦田里的信使', 'The messenger in the wheat'),
      scene: 'e-ride',
      text: tx('你没有跑到。傍晚，一个农夫在麦田里找到你的马，它站着不肯走。命令还在你怀里，字迹清清楚楚。农夫不识字，把它垫在了你的头下。', 'You don’t get there. That evening a farmer finds your horse in the wheat, refusing to leave. The order is still inside your coat, in clear handwriting. The farmer can’t read. He folds it and puts it under your head.'),
      hint: tx('不止一次迎着危险去，最后又亲自上马。', 'Ride towards danger more than once, and mount up yourself at the last.'),
      when: (t) => has(t, 'ride') && has(t, 'brave'),
    },
    {
      id: 'memoir',
      title: tx('皮包里的数字', 'The numbers in the bag'),
      scene: 'e-memoir',
      text: tx('你把皮包里的纸片整理成一本书，写下每一仗真正死了多少人。没有书商敢印。你抄了三份，寄给三个朋友。你死后四十年，其中一份印了出来。', 'You turn the papers in your bag into a book of how many men really died in each battle. No bookseller dares to print it. You make three copies and send them to three friends. Forty years after your death, one of them is printed.'),
      hint: tx('公报说一套，你悄悄记下另一套。', 'The bulletins said one thing. You quietly wrote down another.'),
      when: (t) => has(t, 'notes') && (t.stats.ren ?? 0) >= 5,
    },
    {
      id: 'exile',
      title: tx('大洋对岸', 'Across the ocean'),
      scene: 'e-exile',
      text: tx('国王又回来了，投奔过皇帝的人都上了名单。你半夜坐船去了美洲，在河边开了一所学校，教孩子画地图。他们问地图上哪里是家，你总是先指错。', 'The king is back, and those who joined the emperor are on a list. At midnight you take a ship to America. By a river you open a school and teach children to draw maps. When they ask where home is on the map, you always point to the wrong place first.'),
      hint: tx('皇帝归来时，第一个去迎接他。', 'When the emperor returned, you were first to meet him.'),
      when: (t) => has(t, 'rejoin'),
    },
    {
      id: 'baron',
      title: tx('男爵先生', 'Monsieur le Baron'),
      scene: 'e-baron',
      text: tx('你有爵位，有年金，新朝廷也用得着字写得好的人。客厅里挂着你的画像，胸前全是勋章。小孙女问哪一枚最重，你说，最重的那一枚，没有挂出来。', 'You have a title and a pension, and the new court can use a man who writes well too. In the drawing room hangs your portrait, covered in medals. Your granddaughter asks which is the heaviest. You say the heaviest one is not on show.'),
      hint: tx('命令写得清楚，办得准时，从不多问。', 'Clear orders, on time, no questions asked.'),
      when: (t) => (t.stats.sheng ?? 0) >= 7,
    },
    {
      id: 'halfpay',
      title: tx('半薪军官', 'Half pay'),
      scene: 'e-halfpay',
      text: tx('你领着半份薪水，每天在同一家咖啡馆坐到打烊。老兵们用糖块摆战场，总有人说，要是那天没下雨就好了。你从不争辩，只把糖块一颗颗放回罐子里。', 'You live on half pay and sit in the same café until closing every day. Old soldiers lay out battles in sugar lumps, and someone always says: if only it hadn’t rained that day. You never argue. You just put the lumps back in the bowl, one by one.'),
      hint: tx('没有做绝，也没有走远。', 'You never went to extremes, and never went far away.'),
      when: () => true,
    },
  ],
};
