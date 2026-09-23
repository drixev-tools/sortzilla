import { ISortAlgorithm } from '../interfaces/IAlgorithmSort';
import { IOrderSort } from '../interfaces/IOrderSort';
import { SortProp } from '../typeProps';
import { getCurrentValue } from '../utils/getter';
import { validateArray } from '../utils/validation';
import { OrderBy } from './orderBy/orderBy';

// Bitonic sort is an in-place, NOT stable sort: it is a sorting network, so
// the sequence of compare-exchange steps depends only on the array length,
// never on its values, and equal-keyed elements can be reordered. It does
// O(n log²n) comparisons in every case and needs O(log n) recursion stack.
// Its compare-exchange steps within a merge level are independent of each
// other, which is what makes it parallel-friendly (SIMD/GPU). It uses the
// generalized variant that splits on the greatest power of two below n, so
// any length works without padding.
export default class BitonicSort<T extends string | number | object>
  implements ISortAlgorithm<T>
{
  private ascending: boolean;

  constructor({ ascending = true }: SortProp = {}) {
    this.ascending = ascending;
  }

  // Greatest power of two strictly less than n (n must be > 1)
  private greatestPowerOfTwoBelow(n: number): number {
    let power = 1;

    while (power < n - power) {
      power *= 2;
    }

    return power;
  }

  // Swap positions i and j when they are out of order for `ascending`
  private compareExchange(
    result: T[],
    i: number,
    j: number,
    ascending: boolean,
    field?: T extends object ? keyof T : undefined,
  ): void {
    const first = getCurrentValue(result[i], field);
    const second = getCurrentValue(result[j], field);

    if (ascending ? first > second : first < second) {
      [result[i], result[j]] = [result[j], result[i]];
    }
  }

  // Turn the bitonic sequence result[start..start + length) into a sorted one
  private bitonicMerge(
    result: T[],
    start: number,
    length: number,
    ascending: boolean,
    field?: T extends object ? keyof T : undefined,
  ): void {
    if (length <= 1) {
      return;
    }

    const half = this.greatestPowerOfTwoBelow(length);

    for (let i = start; i < start + length - half; i++) {
      this.compareExchange(result, i, i + half, ascending, field);
    }

    this.bitonicMerge(result, start, half, ascending, field);
    this.bitonicMerge(result, start + half, length - half, ascending, field);
  }

  // Sort one half in each direction so together they form a bitonic sequence
  private bitonicSort(
    result: T[],
    start: number,
    length: number,
    ascending: boolean,
    field?: T extends object ? keyof T : undefined,
  ): void {
    if (length <= 1) {
      return;
    }

    const middle = Math.floor(length / 2);

    this.bitonicSort(result, start, middle, !ascending, field);
    this.bitonicSort(result, start + middle, length - middle, ascending, field);
    this.bitonicMerge(result, start, length, ascending, field);
  }

  sort(
    array: T[],
    field?: T extends object ? keyof T : undefined,
  ): T[] & IOrderSort<T> {
    const result = validateArray(array, field);

    this.bitonicSort(result, 0, result.length, this.ascending, field);

    const orderComplement = OrderBy(result, field);
    return Object.assign(result, { ...orderComplement });
  }
}
