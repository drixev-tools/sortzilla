import { ISortAlgorithm } from '../interfaces/IAlgorithmSort';
import { IOrderSort } from '../interfaces/IOrderSort';
import { SortProp } from '../typeProps';
import { getFieldValue } from '../utils/getter';
import { validateArray } from '../utils/validation';
import { OrderBy } from './orderBy/orderBy';

type BucketEntry<T> = { key: number; item: T };

// Sorts a bucket in place by `.key`, ascending, using the same strict
// (never-swap-on-equal) comparison InsertionSort uses, so tied keys keep
// their original relative order.
function insertionSortAscending<T>(bucket: BucketEntry<T>[]): void {
  for (let i = 1; i < bucket.length; i++) {
    const current = bucket[i];
    let j = i - 1;

    while (j >= 0 && bucket[j].key > current.key) {
      bucket[j + 1] = bucket[j];
      j--;
    }
    bucket[j + 1] = current;
  }
}

// Same as insertionSortAscending, but descending.
function insertionSortDescending<T>(bucket: BucketEntry<T>[]): void {
  for (let i = 1; i < bucket.length; i++) {
    const current = bucket[i];
    let j = i - 1;

    while (j >= 0 && bucket[j].key < current.key) {
      bucket[j + 1] = bucket[j];
      j--;
    }
    bucket[j + 1] = current;
  }
}

export default class BucketSort<T extends string | number | object>
  implements ISortAlgorithm<T>
{
  private ascending: boolean;

  constructor({ ascending = true }: SortProp = {}) {
    this.ascending = ascending;
  }

  sort(
    array: T[],
    field?: T extends object ? keyof T : undefined,
  ): T[] & IOrderSort<T> {
    const result = validateArray(array, field);

    if (result.length === 0) {
      return Object.assign(result, { ...OrderBy(result, field) });
    }

    // Extract the numeric key for each element. Unlike CountingSort/RadixSort
    // (integers only), BucketSort supports any finite number, floats included.
    const pairs: BucketEntry<T>[] = [];
    if (field) {
      for (const el of result) {
        const val = getFieldValue(el as T, field);
        if (typeof val !== 'number') {
          throw new Error('BucketSort only supports number fields.');
        }
        if (!Number.isFinite(val)) {
          throw new Error(
            'BucketSort does not support NaN or Infinity values.',
          );
        }
        pairs.push({ key: val, item: el });
      }
    } else {
      for (const el of result as unknown as number[]) {
        if (typeof el !== 'number') {
          throw new Error('BucketSort only supports arrays of numbers.');
        }
        if (!Number.isFinite(el)) {
          throw new Error(
            'BucketSort does not support NaN or Infinity values.',
          );
        }
        pairs.push({ key: el, item: el as unknown as T });
      }
    }

    const keys = pairs.map((pair) => pair.key);
    const min = Math.min(...keys);
    const max = Math.max(...keys);
    const range = max - min;

    const bucketCount = result.length;
    const buckets: BucketEntry<T>[][] = Array.from(
      { length: bucketCount },
      () => [],
    );

    for (const pair of pairs) {
      const idx =
        range === 0
          ? 0
          : Math.min(
              bucketCount - 1,
              Math.floor(((pair.key - min) / range) * bucketCount),
            );
      buckets[idx].push(pair);
    }

    const output: T[] = [];

    if (this.ascending) {
      for (const bucket of buckets) {
        insertionSortAscending(bucket);
        for (const pair of bucket) {
          output.push(pair.item);
        }
      }
    } else {
      for (let i = buckets.length - 1; i >= 0; i--) {
        const bucket = buckets[i];
        insertionSortDescending(bucket);
        for (const pair of bucket) {
          output.push(pair.item);
        }
      }
    }

    const orderComplement = OrderBy(output, field);
    return Object.assign(output, { ...orderComplement });
  }
}
