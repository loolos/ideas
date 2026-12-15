import type { CharacterDef } from '../types';
import { baochai } from './baochai';
import { daiyu } from './daiyu';
import { fengjie } from './fengjie';
import { qingwen } from './qingwen';
import { xuepan } from './xuepan';

export const PLAYABLE: CharacterDef[] = [fengjie, daiyu, qingwen, baochai, xuepan];

/** Characters on the cabinet that are designed but not built yet. */
export const COMING: Array<{ name: string; epithet: string }> = [
  { name: '贾宝玉', epithet: '怡红心事' },
  { name: '贾探春', epithet: '兴利除弊' },
  { name: '香菱', epithet: '苦吟学诗' },
  { name: '贾环', epithet: '灯谜翻身' },
];

export function getCharacter(id: string): CharacterDef | undefined {
  return PLAYABLE.find((c) => c.id === id);
}
