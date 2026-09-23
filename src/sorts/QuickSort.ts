import { ISortAlgorithm } from '../interfaces/IAlgorithmSort';
import { IOrderSort } from '../interfaces/IOrderSort';
import { SortProp } from '../typeProps';
import { getFieldValue } from '../utils/getter';
import { validateArray } from '../utils/validation';
import { OrderBy } from './orderBy/orderBy';

export default class QuickSort<T extends string | number | object>
  implements ISortAlgorithm<T>
{
  private ascending: boolean;
  private ipivotStart?: number;
  private firstLoop: boolean = true;

  constructor({
    ascending = true,
    ipivot = -1,
  }: SortProp & { ipivot?: number } = {}) {
    this.ascending = ascending;
    this.ipivotStart = ipivot;
  }
  sort(
    array: T[],
    field?: T extends object ? keyof T : undefined,
  ): T[] & IOrderSort<T> {
    this.firstLoop = true;

    const result = validateArray(array, field);

    if (result.length <= 1) {
      return Object.assign(result, { ...OrderBy(result, field) });
    }

    if (
      this.ipivotStart !== undefined &&
      this.ipivotStart >= 0 &&
      this.ipivotStart >= result.length
    ) {
      throw new Error('Pivot must be inside of the array');
    }

    const low: number = 0;
    const high: number = result.length - 1;

    this.quick(result, low, high, field);

    const orderComplement = OrderBy(result, field);
    return Object.assign(result, { ...orderComplement });
  }

  private quick(array: T[], low: number, high: number, field?: keyof T) {
    while (low < high) {
      let pivotIndex: number | undefined;

      if (
        this.firstLoop &&
        this.ipivotStart !== undefined &&
        this.ipivotStart >= 0
      ) {
        pivotIndex = this.ipivotStart;
        this.firstLoop = false;
      }

      const [lt, gt] = this.partition(array, low, high, field, pivotIndex);

      // Recurse into the smaller side and loop on the larger one so stack
      // depth stays O(log n).
      if (lt - low < high - gt) {
        this.quick(array, low, lt - 1, field);
        low = gt + 1;
      } else {
        this.quick(array, gt + 1, high, field);
        high = lt - 1;
      }
    }
  }

  // Three-way partition: elements equal to the pivot are grouped in
  // [lt, gt] and skipped, so many duplicates cannot degrade to O(n^2).
  private partition(
    array: T[],
    low: number,
    high: number,
    field?: keyof T,
    pivotIndex?: number,
  ): [number, number] {
    // A caller-chosen pivot index only picks the pivot VALUE of this split.
    // Otherwise use a random one to avoid the O(n^2) worst case of a fixed
    // pivot on already sorted/reverse-sorted input.
    const chosenIndex =
      pivotIndex !== undefined
        ? pivotIndex
        : low + Math.floor(Math.random() * (high - low + 1));

    const valueOf = (item: T) =>
      (field ? getFieldValue(item, field) : item) as number;
    const before = (a: number, b: number) => (this.ascending ? a < b : a > b);

    const pivot = valueOf(array[chosenIndex]);

    let lt = low;
    let gt = high;
    let i = low;

    while (i <= gt) {
      const current = valueOf(array[i]);

      if (before(current, pivot)) {
        [array[lt], array[i]] = [array[i], array[lt]];
        lt++;
        i++;
      } else if (before(pivot, current)) {
        [array[i], array[gt]] = [array[gt], array[i]];
        gt--;
      } else {
        i++;
      }
    }

    return [lt, gt];
  }
}
