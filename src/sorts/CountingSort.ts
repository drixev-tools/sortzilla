import { ISortAlgorithm } from '../interfaces/IAlgorithmSort';
import { IOrderSort } from '../interfaces/IOrderSort';
import { SortProp } from '../typeProps';
import { getCurrentValue, getFieldValue } from '../utils/getter';
import { validateArray } from '../utils/validation';
import { OrderBy } from './orderBy/orderBy';

// Above this, the `count` bucket array (sized by max - min + 1) would risk
// an out-of-memory allocation for widely-spread integer input.
const MAX_RANGE = 1_000_000;

export default class CountingSort<T extends string | number | object>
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

    // Extract values (string → first-char code, number → number). Counting
    // sort only orders by this key; same-key strings are stabilized below
    // by full-string comparison.
    let filtered: number[] = [];
    if (field) {
      filtered = result.map((el) => {
        const val = getFieldValue(el as T, field);
        if (typeof val === 'number') {
          if (!Number.isInteger(val)) {
            throw new Error('CountingSort only supports integer numbers.');
          }
          return val;
        } else if (typeof val === 'string') {
          return val.charCodeAt(0);
        }
        throw new Error('CountingSort only supports number or string fields');
      });
    } else {
      filtered = (result as (string | number)[]).map((val) => {
        if (typeof val === 'number') {
          if (!Number.isInteger(val)) {
            throw new Error('CountingSort only supports integer numbers.');
          }
          return val;
        } else if (typeof val === 'string') {
          return val.charCodeAt(0);
        }
        throw new Error(
          'CountingSort only supports arrays of numbers or strings',
        );
      });
    }

    // Handle min/max for negative values
    const min = Math.min(...filtered);
    const max = Math.max(...filtered);
    const range = max - min + 1;

    if (range > MAX_RANGE) {
      throw new Error(
        `CountingSort range too large (${range}, max is ${MAX_RANGE}). ` +
          'Use a different algorithm for widely spread values.',
      );
    }

    const count: number[] = Array(range).fill(0);

    for (const num of filtered) {
      count[num - min]++;
    }

    if (this.ascending) {
      for (let i = 1; i < count.length; i++) {
        count[i] += count[i - 1];
      }
    } else {
      for (let i = count.length - 2; i >= 0; i--) {
        count[i] += count[i + 1];
      }
    }

    const output = new Array(result.length);

    const place = (i: number) => {
      const v = filtered[i];
      const idx = count[v - min] - 1;
      output[idx] = result[i];
      count[v - min]--;
    };

    if (this.ascending) {
      for (let i = result.length - 1; i >= 0; i--) {
        place(i);
      }
    } else {
      for (let i = 0; i < result.length; i++) {
        place(i);
      }
    }

    if (this.isStringKeyed(result, field)) {
      this.stabilizeStringRuns(output, field);
    }

    const orderComplement = OrderBy(output, field);
    return Object.assign(output, { ...orderComplement });
  }

  private isStringKeyed(result: T[], field?: keyof T): boolean {
    const sample = getCurrentValue(result[0], field);
    return typeof sample === 'string';
  }

  // Counting sort only orders strings by their first character's code, so
  // elements sharing a first character land in the same contiguous run but
  // aren't ordered by the rest of the string. Fix that up in place.
  private stabilizeStringRuns(output: T[], field?: keyof T): void {
    let start = 0;
    while (start < output.length) {
      const startValue = getCurrentValue(output[start], field) as string;
      let end = start + 1;
      while (
        end < output.length &&
        (getCurrentValue(output[end], field) as string)[0] === startValue[0]
      ) {
        end++;
      }

      if (end - start > 1) {
        const run = output.slice(start, end).sort((a, b) => {
          const av = getCurrentValue(a, field) as string;
          const bv = getCurrentValue(b, field) as string;
          const cmp = av < bv ? -1 : av > bv ? 1 : 0;
          return this.ascending ? cmp : -cmp;
        });
        for (let k = 0; k < run.length; k++) {
          output[start + k] = run[k];
        }
      }

      start = end;
    }
  }
}
