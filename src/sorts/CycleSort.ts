import { ISortAlgorithm } from '../interfaces/IAlgorithmSort';
import { IOrderSort } from '../interfaces/IOrderSort';
import { SortProp } from '../typeProps';
import { getCurrentValue } from '../utils/getter';
import { validateArray } from '../utils/validation';
import { OrderBy } from './orderBy/orderBy';

// Cycle sort is an in-place, NOT stable sort: it places each element
// directly at its final position by counting how many elements belong
// before it, so equal-keyed elements can be reordered relative to each
// other. It is O(n²) in every case, but performs the minimum possible
// number of writes (at most n - 1), which is its only reason to exist.
export default class CycleSort<T extends string | number | object>
  implements ISortAlgorithm<T>
{
  private ascending: boolean;

  constructor({ ascending = true }: SortProp = {}) {
    this.ascending = ascending;
  }

  // True when `a` must be placed before `b` in the requested order
  private isBefore(
    a: T,
    b: T,
    field?: T extends object ? keyof T : undefined,
  ): boolean {
    const first = getCurrentValue(a, field);
    const second = getCurrentValue(b, field);

    return this.ascending ? first < second : first > second;
  }

  // Position `item` takes among result[cycleStart..], ignoring ties
  private countPosition(
    result: T[],
    item: T,
    cycleStart: number,
    field?: T extends object ? keyof T : undefined,
  ): number {
    let pos = cycleStart;

    for (let i = cycleStart + 1; i < result.length; i++) {
      if (this.isBefore(result[i], item, field)) {
        pos++;
      }
    }

    return pos;
  }

  // Move past elements whose key equals the item's key (duplicates)
  private skipTies(
    result: T[],
    item: T,
    pos: number,
    field?: T extends object ? keyof T : undefined,
  ): number {
    while (
      pos < result.length &&
      !this.isBefore(item, result[pos], field) &&
      !this.isBefore(result[pos], item, field)
    ) {
      pos++;
    }

    return pos;
  }

  sort(
    array: T[],
    field?: T extends object ? keyof T : undefined,
  ): T[] & IOrderSort<T> {
    const result = validateArray(array, field);

    for (let cycleStart = 0; cycleStart < result.length - 1; cycleStart++) {
      let item = result[cycleStart];
      let pos = this.countPosition(result, item, cycleStart, field);

      // Already in its final position
      if (pos === cycleStart) {
        continue;
      }

      pos = this.skipTies(result, item, pos, field);
      [item, result[pos]] = [result[pos], item];

      // Rotate the rest of the cycle until it returns to cycleStart
      while (pos !== cycleStart) {
        pos = this.countPosition(result, item, cycleStart, field);
        pos = this.skipTies(result, item, pos, field);
        [item, result[pos]] = [result[pos], item];
      }
    }

    const orderComplement = OrderBy(result, field);
    return Object.assign(result, { ...orderComplement });
  }
}
