import type { CharacterDef } from '../types';
import { daiyu } from './daiyu';
import { fengjie } from './fengjie';

export const PLAYABLE: CharacterDef[] = [fengjie, daiyu];

/** Characters on the cabinet that are designed but not built yet. */
export const COMING: Array<{ name: string; epithet: string }> = [
  { name: '贾宝玉', epithet: '怡红心事' },
  { name: '贾探春', epithet: '兴利除弊' },
  { name: '晴雯', epithet: '心比天高' },
  { name: '香菱', epithet: '苦吟学诗' },
  { name: '薛宝钗', epithet: '金锁天平' },
  { name: '薛蟠', epithet: '呆霸王' },
  { name: '贾环', epithet: '灯谜翻身' },
];

export function getCharacter(id: string): CharacterDef | undefined {
  return PLAYABLE.find((c) => c.id === id);
}
