import type { CharacterDef } from '../types';
import { baochai } from './baochai';
import { baoyu } from './baoyu';
import { daiyu } from './daiyu';
import { fengjie } from './fengjie';
import { jiahuan } from './jiahuan';
import { liwan } from './liwan';
import { miaoyu } from './miaoyu';
import { qingwen } from './qingwen';
import { tanchun } from './tanchun';
import { xiangling } from './xiangling';
import { xiangyun } from './xiangyun';
import { xuepan } from './xuepan';

export const PLAYABLE: CharacterDef[] = [fengjie, daiyu, baoyu, tanchun, qingwen, xiangling, baochai, xuepan, jiahuan, xiangyun, miaoyu, liwan];

export function getCharacter(id: string): CharacterDef | undefined {
  return PLAYABLE.find((c) => c.id === id);
}
