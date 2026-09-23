import { ISortAlgorithm } from '../interfaces/IAlgorithmSort';
import { IOrderSort } from '../interfaces/IOrderSort';
import { validateArray } from '../utils/validation';
import { OrderBy } from './orderBy/orderBy';
import { getFieldValue } from '../utils/getter';
import { SortProp } from '../typeProps';

// Gnome sort is a stable sort: it only swaps adjacent elements that are
// strictly out of order, so equal-keyed elements never cross each other.
export default class GnomeSort<T extends string | number | object>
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

    let pos = 0;

    while (pos < result.length) {
      if (pos === 0) {
        pos++;
        continue;
      }

      let shouldSwap = false;

      if (field) {
        const previousValue = getFieldValue(
          result[pos - 1] as T,
          field,
        ) as number;
        const currentValue = getFieldValue(result[pos] as T, field) as number;

        shouldSwap = this.ascending
          ? previousValue > currentValue
          : previousValue < currentValue;
      } else {
        shouldSwap = this.ascending
          ? result[pos - 1] > result[pos]
          : result[pos - 1] < result[pos];
      }

      if (shouldSwap) {
        [result[pos - 1], result[pos]] = [result[pos], result[pos - 1]];
        pos--;
      } else {
        pos++;
      }
    }

    const orderComplement = OrderBy(result, field);
    return Object.assign(result, { ...orderComplement });
  }
}
