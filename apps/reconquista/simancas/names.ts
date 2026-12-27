import { tx } from '../../../shared/i18n';
import type { AllyId } from './engine';

export const ALLY: Record<AllyId, { name: string; city: string }> = {
  castile: { name: tx('卡斯蒂利亚', 'Castile'), city: tx('布尔戈斯', 'Burgos') },
  navarre: { name: tx('纳瓦拉', 'Navarre'), city: tx('潘普洛纳', 'Pamplona') },
};
export const listed = (ids: AllyId[]) => ids.map((id) => ALLY[id].name).join(tx('和', ' and '));
