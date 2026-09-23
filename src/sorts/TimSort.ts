import { ISortAlgorithm } from '../interfaces/IAlgorithmSort';
import { IOrderSort } from '../interfaces/IOrderSort';
import { validateArray } from '../utils/validation';
import { OrderBy } from './orderBy/orderBy';
import { getFieldValue } from '../utils/getter';
import { SortProp } from '../typeProps';

const MIN_MERGE = 32;

// Tim sort is a stable sort: runs are only extended by strictly-ordered
// elements (strictly descending runs are reversed), insertion sort never
// moves an element past an equal one, and merges take from the left run
// on ties.
export default class TimSort<T extends string | number | object>
  implements ISortAlgorithm<T>
{
  private ascending: boolean;

  constructor({ ascending = true }: SortProp = {}) {
    this.ascending = ascending;
  }
  //implementation of the sort method

  sort(
    array: T[],
    field?: T extends object ? keyof T : undefined,
  ): T[] & IOrderSort<T> {
    const result = validateArray(array, field);

    if (result.length === 0) {
      return Object.assign(result, { ...OrderBy(result, field) });
    }

    const n = result.length;
    const minRun = this.minRunLength(n);

    // run boundaries: run k spans [bounds[k], bounds[k + 1])
    let bounds: number[] = [0];
    let start = 0;

    while (start < n) {
      let end = this.countRun(result, start, field);
      const forcedEnd = Math.min(start + minRun, n);

      if (end < forcedEnd) {
        this.insertionSort(result, start, end, forcedEnd, field);
        end = forcedEnd;
      }

      bounds.push(end);
      start = end;
    }

    while (bounds.length > 2) {
      const next = [bounds[0]];
      let i = 0;

      for (; i + 2 < bounds.length; i += 2) {
        this.merge(result, bounds[i], bounds[i + 1], bounds[i + 2], field);
        next.push(bounds[i + 2]);
      }

      if (i + 1 < bounds.length) {
        next.push(bounds[i + 1]);
      }
      bounds = next;
    }

    const orderComplement = OrderBy(result, field);
    return Object.assign(result, { ...orderComplement });
  }

  private minRunLength(n: number): number {
    let r = 0;
    while (n >= MIN_MERGE) {
      r |= n & 1;
      n >>= 1;
    }
    return n + r;
  }

  // true when `a` must be placed strictly before `b`
  private precedes(a: T, b: T, field?: keyof T): boolean {
    if (field) {
      const aValue = getFieldValue(a, field) as number;
      const bValue = getFieldValue(b, field) as number;
      return this.ascending ? aValue < bValue : aValue > bValue;
    }
    return this.ascending ? a < b : a > b;
  }

  // returns the end (exclusive) of the natural run starting at `start`,
  // reversing it in place when it is strictly descending
  private countRun(array: T[], start: number, field?: keyof T): number {
    const n = array.length;
    let end = start + 1;

    if (end === n) {
      return end;
    }

    if (this.precedes(array[end], array[end - 1], field)) {
      while (end < n && this.precedes(array[end], array[end - 1], field)) {
        end++;
      }
      for (let lo = start, hi = end - 1; lo < hi; lo++, hi--) {
        [array[lo], array[hi]] = [array[hi], array[lo]];
      }
    } else {
      while (end < n && !this.precedes(array[end], array[end - 1], field)) {
        end++;
      }
    }

    return end;
  }

  // extends the sorted prefix [start, sortedEnd) up to `end`
  private insertionSort(
    array: T[],
    start: number,
    sortedEnd: number,
    end: number,
    field?: keyof T,
  ): void {
    for (let i = sortedEnd; i < end; i++) {
      const pivot = array[i];
      let j = i - 1;

      while (j >= start && this.precedes(pivot, array[j], field)) {
        array[j + 1] = array[j];
        j--;
      }
      array[j + 1] = pivot;
    }
  }

  // merges the adjacent sorted runs [lo, mid) and [mid, hi) in place
  private merge(
    array: T[],
    lo: number,
    mid: number,
    hi: number,
    field?: keyof T,
  ): void {
    if (!this.precedes(array[mid], array[mid - 1], field)) {
      return;
    }

    const left = array.slice(lo, mid);
    let i = 0;
    let j = mid;
    let k = lo;

    while (i < left.length && j < hi) {
      if (this.precedes(array[j], left[i], field)) {
        array[k++] = array[j++];
      } else {
        array[k++] = left[i++];
      }
    }

    while (i < left.length) {
      array[k++] = left[i++];
    }
  }
}
