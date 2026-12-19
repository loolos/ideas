import { BRANCH } from '../branches';
import type { BranchId } from '../types';

/** A branch's colour, for sides that stand for a branch. */
export const col = (id: BranchId) => BRANCH[id].color;
