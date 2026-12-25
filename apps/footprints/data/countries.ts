/** Countries and regions that appear in the trips. `num` is the ISO 3166 numeric code used by world-atlas. */
import { tx } from '../../../shared/i18n';

export interface Country {
  name: string;
  num: string;
}

export const countries: Record<string, Country> = {
  US: { name: tx('美國', 'United States'), num: '840' },
  CA: { name: tx('加拿大', 'Canada'), num: '124' },
  TW: { name: tx('台灣', 'Taiwan'), num: '158' },
  CN: { name: tx('中國', 'China'), num: '156' },
  JP: { name: tx('日本', 'Japan'), num: '392' },
  KR: { name: tx('韓國', 'South Korea'), num: '410' },
  TH: { name: tx('泰國', 'Thailand'), num: '764' },
  IS: { name: tx('冰島', 'Iceland'), num: '352' },
  DK: { name: tx('丹麥', 'Denmark'), num: '208' },
  DE: { name: tx('德國', 'Germany'), num: '276' },
  NL: { name: tx('荷蘭', 'Netherlands'), num: '528' },
  GB: { name: tx('英國', 'United Kingdom'), num: '826' },
  IE: { name: tx('愛爾蘭', 'Ireland'), num: '372' },
  LU: { name: tx('盧森堡', 'Luxembourg'), num: '442' },
  BE: { name: tx('比利時', 'Belgium'), num: '056' },
  CH: { name: tx('瑞士', 'Switzerland'), num: '756' },
  AT: { name: tx('奧地利', 'Austria'), num: '040' },
  AE: { name: tx('阿聯', 'UAE'), num: '784' },
  MX: { name: tx('墨西哥', 'Mexico'), num: '484' },
  EG: { name: tx('埃及', 'Egypt'), num: '818' },
  ES: { name: tx('西班牙', 'Spain'), num: '724' },
};
