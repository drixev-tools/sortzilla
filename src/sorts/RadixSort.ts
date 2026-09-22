import { ISortAlgorithm } from '../interfaces/IAlgorithmSort';
import { IOrderSort } from '../interfaces/IOrderSort';
import { SortProp } from '../typeProps';
import { getFieldValue } from '../utils/getter';
import { validateArray } from '../utils/validation';
import { OrderBy } from './orderBy/orderBy';

export default class RadixSort<T extends string | number | object>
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

    // Extract the numeric key for each element. Radix sort here only
    // supports integer numbers (see CountingSort for string support).
    let filtered: number[] = [];
    if (field) {
      filtered = result.map((el) => {
        const val = getFieldValue(el as T, field);
        if (typeof val !== 'number') {
          throw new Error('RadixSort only supports number fields.');
        }
        if (!Number.isInteger(val)) {
          throw new Error('RadixSort only supports integer numbers.');
        }
        return val;
      });
    } else {
      filtered = (result as number[]).map((val) => {
        if (typeof val !== 'number') {
          throw new Error('RadixSort only supports arrays of numbers.');
        }
        if (!Number.isInteger(val)) {
          throw new Error('RadixSort only supports integer numbers.');
        }
        return val;
      });
    }

    // Shift every key by -min so all keys are non-negative, since digit
    // extraction (Math.floor(key / exp) % 10) requires non-negative numbers.
    const min = Math.min(...filtered);
    const shiftedKeys = filtered.map((val) => val - min);
    const max = Math.max(...shiftedKeys);

    // For descending, sort by the complement (max - key) ascending instead
    // of the key ascending. This yields correct descending order without a
    // final array reverse, so equal-key elements keep their original
    // relative order either way (same tie-preservation guarantee every
    // comparison-based sort in this repo has). `max` is unchanged by taking
    // the complement, since shiftedKeys already start at 0.
    let keys = this.ascending ? shiftedKeys : shiftedKeys.map((k) => max - k);
    let elements: T[] = result;

    // If every shifted key is 0, all original values were equal; there's
    // nothing left to order by digit.
    if (max !== 0) {
      for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
        const digitOf = (key: number) => Math.floor(key / exp) % 10;

        // Every digit pass is a stable ascending counting sort on the digit
        // (0-9), same technique as CountingSort.place: forward cumulative
        // sum of the 10 bucket counts, then place elements by iterating the
        // current arrays in reverse. Direction is already baked into `keys`
        // above, so no per-pass ascending/descending branching is needed.
        const count: number[] = Array(10).fill(0);
        for (const key of keys) {
          count[digitOf(key)]++;
        }

        for (let i = 1; i < count.length; i++) {
          count[i] += count[i - 1];
        }

        const outputKeys = new Array(keys.length);
        const outputElements = new Array(elements.length);

        const place = (i: number) => {
          const digit = digitOf(keys[i]);
          const idx = count[digit] - 1;
          outputKeys[idx] = keys[i];
          outputElements[idx] = elements[i];
          count[digit]--;
        };

        for (let i = keys.length - 1; i >= 0; i--) {
          place(i);
        }

        keys = outputKeys;
        elements = outputElements;
      }
    }

    const orderComplement = OrderBy(elements, field);
    return Object.assign(elements, { ...orderComplement });
  }
}
