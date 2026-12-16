/** Countries and regions that appear in the trips. `num` is the ISO 3166 numeric code used by world-atlas. */
export interface Country {
  name: string;
  num: string;
}

export const countries: Record<string, Country> = {
  US: { name: '美國', num: '840' },
  CA: { name: '加拿大', num: '124' },
  TW: { name: '台灣', num: '158' },
  CN: { name: '中國', num: '156' },
  JP: { name: '日本', num: '392' },
  KR: { name: '韓國', num: '410' },
  TH: { name: '泰國', num: '764' },
  IS: { name: '冰島', num: '352' },
  DK: { name: '丹麥', num: '208' },
  DE: { name: '德國', num: '276' },
  NL: { name: '荷蘭', num: '528' },
  GB: { name: '英國', num: '826' },
  IE: { name: '愛爾蘭', num: '372' },
  LU: { name: '盧森堡', num: '442' },
  BE: { name: '比利時', num: '056' },
  CH: { name: '瑞士', num: '756' },
  AT: { name: '奧地利', num: '040' },
  AE: { name: '阿聯', num: '784' },
  MX: { name: '墨西哥', num: '484' },
  EG: { name: '埃及', num: '818' },
  ES: { name: '西班牙', num: '724' },
};
