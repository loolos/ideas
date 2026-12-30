import { tx } from '../../../shared/i18n';
import type { CityId, SideId } from './engine';

export const SIDE: Record<SideId, string> = {
  cordoba: tx('科尔多瓦派', 'Cordobans'),
  berbers: tx('柏柏尔派', 'Berbers'),
};
export const CITY: Record<CityId, string> = {
  burgos: tx('布尔戈斯', 'Burgos'),
  medinaceli: tx('梅迪纳塞利', 'Medinaceli'),
  toledo: tx('托莱多', 'Toledo'),
  tortosa: tx('托尔托萨', 'Tortosa'),
  valencia: tx('巴伦西亚', 'Valencia'),
  cordoba: tx('科尔多瓦', 'Córdoba'),
  alcala: tx('阿尔卡拉', 'Alcalá'),
  calatrava: tx('卡拉特拉瓦', 'Calatrava'),
  jaen: tx('哈恩', 'Jaén'),
  merida: tx('梅里达', 'Mérida'),
  algeciras: tx('阿尔赫西拉斯', 'Algeciras'),
};
