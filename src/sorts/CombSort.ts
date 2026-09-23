import { ISortAlgorithm } from '../interfaces/IAlgorithmSort';
import { IOrderSort } from '../interfaces/IOrderSort';
import { validateArray } from '../utils/validation';
import { OrderBy } from './orderBy/orderBy';
import { getFieldValue } from '../utils/getter';
import { SortProp } from '../typeProps';

// Comb sort is NOT a stable sort: because it compares and swaps elements
// that are `gap` positions apart (not just adjacent ones), an equal-keyed
// element can leapfrog past another equal-keyed element during an
// early, wide-gap pass, changing their relative order.
export default class CombSort<T extends string | number | object>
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

    let gap = result.length;
    let swapped = true;

    while (gap > 1 || swapped) {
      gap = Math.floor(gap / 1.3);
      if (gap < 1) {
        gap = 1;
      }

      swapped = false;

      for (let i = 0; i + gap < result.length; i++) {
        let shouldSwap = false;

        if (field) {
          const currentValue = getFieldValue(result[i] as T, field) as number;
          const nextValue = getFieldValue(
            result[i + gap] as T,
            field,
          ) as number;

          shouldSwap = this.ascending
            ? currentValue > nextValue
            : currentValue < nextValue;
        } else {
          shouldSwap = this.ascending
            ? result[i] > result[i + gap]
            : result[i] < result[i + gap];
        }
        if (shouldSwap) {
          [result[i], result[i + gap]] = [result[i + gap], result[i]];
          swapped = true;
        }
      }
    }

    const orderComplement = OrderBy(result, field);
    return Object.assign(result, { ...orderComplement });
  }
}
