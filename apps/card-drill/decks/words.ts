import { tx } from '../../../shared/i18n';
import type { Word } from './types';

// "word Chinese English" per line, _ for a space. Only words whose reading is the plain
// row of their signs: no long vowels, no small tsu, no particles.
const parse = (table: string): Word[] =>
  table.trim().split('\n').map((line) => {
    const [text, zh, en] = line.split(' ');
    return { text, meaning: tx(zh, en.replaceAll('_', ' ')) };
  });

export const hiraganaWords = parse(`
さくら 樱花 cherry_blossom
ねこ 猫 cat
いぬ 狗 dog
すし 寿司 sushi
うみ 海 sea
やま 山 mountain
かわ 河 river
はな 花 flower
そら 天空 sky
ゆき 雪 snow
あめ 雨 rain
ほし 星星 star
つき 月亮 moon
とり 鸟 bird
さかな 鱼 fish
たまご 鸡蛋 egg
みず 水 water
ひと 人 person
ともだち 朋友 friend
くるま 汽车 car
えき 车站 station
ほん 书 book
にく 肉 meat
やさい 蔬菜 vegetables
りんご 苹果 apple
いちご 草莓 strawberry
はる 春天 spring
なつ 夏天 summer
あき 秋天 autumn
ふゆ 冬天 winter
あさ 早上 morning
よる 晚上 night
いえ 家 house
わたし 我 I
しお 盐 salt
おかね 钱 money
てがみ 信 letter
めがね 眼镜 glasses
でんわ 电话 telephone
かばん 包 bag
たぬき 貉 raccoon_dog
うさぎ 兔子 rabbit
きつね 狐狸 fox
くま 熊 bear
うし 牛 cow
うま 马 horse
ぶた 猪 pig
かえる 青蛙 frog
へや 房间 room
かさ 伞 umbrella
くつ 鞋 shoes
あたま 头 head
みみ 耳朵 ear
なまえ 名字 name
にわ 院子 garden
むし 虫子 insect
まち 城镇 town
みせ 店 shop
もり 森林 forest
のり 海苔 seaweed
ゆめ 梦 dream
れきし 历史 history
ろく 六 six
ぬの 布 cloth
おにぎり 饭团 rice_ball
おちゃ 茶 tea
いしゃ 医生 doctor
かいしゃ 公司 company
でんしゃ 电车 train
しゃしん 照片 photo
じてんしゃ 自行车 bicycle
きょねん 去年 last_year
ひゃく 一百 hundred`);

export const katakanaWords = parse(`
カメラ 相机 camera
テニス 网球 tennis
ホテル 酒店 hotel
トマト 番茄 tomato
バナナ 香蕉 banana
ピアノ 钢琴 piano
パン 面包 bread
ドア 门 door
ペン 笔 pen
レモン 柠檬 lemon
メロン 蜜瓜 melon
ミルク 牛奶 milk
アイス 冰淇淋 ice_cream
テレビ 电视 TV
ラジオ 收音机 radio
ネクタイ 领带 necktie
トイレ 洗手间 toilet
ワイン 葡萄酒 wine
クラス 班级 class
タオル 毛巾 towel
ナイフ 刀 knife
シャツ 衬衫 shirt
リボン 丝带 ribbon
マスク 口罩 mask
サラダ 沙拉 salad
オレンジ 橙子 orange
アメリカ 美国 America
カナダ 加拿大 Canada
スペイン 西班牙 Spain
フランス 法国 France
ドイツ 德国 Germany
イタリア 意大利 Italy
ロシア 俄罗斯 Russia
メキシコ 墨西哥 Mexico
キウイ 猕猴桃 kiwi
ココア 可可 cocoa
ヘリ 直升机 helicopter
ハム 火腿 ham
ユリ 百合 lily
ヨガ 瑜伽 yoga
ソロ 独奏 solo`);

// First tone only, which is written without a tone mark.
export const bopomofoWords = parse(`
ㄇㄠ 貓 cat
ㄕㄨ 書 book
ㄏㄨㄚ 花 flower
ㄐㄧ 雞 chicken
ㄔㄜ 車 car
ㄕㄢ 山 mountain
ㄊㄧㄢ 天 sky
ㄒㄧㄥ 星 star
ㄉㄥ 燈 lamp
ㄉㄠ 刀 knife
ㄊㄤ 湯 soup
ㄈㄥ 風 wind
ㄐㄧㄚ 家 home
ㄍㄨㄚ 瓜 melon
ㄒㄧㄚ 蝦 shrimp
ㄅㄧㄥ 冰 ice
ㄅㄟ 杯 cup
ㄅㄠ 包 bag
ㄓㄨ 豬 pig
ㄔㄨㄤ 窗 window
ㄙㄢ 三 three
ㄎㄞ 開 open
ㄏㄜ 喝 drink
ㄊㄚ 他 he
ㄒㄧㄍㄨㄚ 西瓜 watermelon
ㄈㄟㄐㄧ 飛機 airplane
ㄎㄚㄈㄟ 咖啡 coffee
ㄕㄨㄅㄠ 書包 school_bag
ㄍㄨㄥㄔㄜ 公車 bus
ㄧㄕㄥ 醫生 doctor
ㄙㄐㄧ 司機 driver
ㄉㄠㄔㄚ 刀叉 knife_and_fork
ㄉㄨㄥㄍㄨㄚ 冬瓜 winter_melon
ㄘㄞ 猜 guess
ㄗㄨ 租 rent
ㄖㄥ 扔 throw
ㄆㄠ 拋 toss`);
