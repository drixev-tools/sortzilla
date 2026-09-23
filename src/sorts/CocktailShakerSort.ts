import { ISortAlgorithm } from '../interfaces/IAlgorithmSort';
import { IOrderSort } from '../interfaces/IOrderSort';
import { validateArray } from '../utils/validation';
import { OrderBy } from './orderBy/orderBy';
import { getFieldValue } from '../utils/getter';
import { SortProp } from '../typeProps';

export default class CocktailShakerSort<T extends string | number | object>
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

    let start = 0;
    let end = result.length - 1;
    let swapped: boolean;

    do {
      swapped = false;

      for (let i = start; i < end; i++) {
        let shouldSwap = false;

        if (field) {
          const currentValue = getFieldValue(result[i] as T, field) as number;
          const nextValue = getFieldValue(result[i + 1] as T, field) as number;

          shouldSwap = this.ascending
            ? currentValue > nextValue
            : currentValue < nextValue;
        } else {
          shouldSwap = this.ascending
            ? result[i] > result[i + 1]
            : result[i] < result[i + 1];
        }
        if (shouldSwap) {
          [result[i], result[i + 1]] = [result[i + 1], result[i]];
          swapped = true;
        }
      }
      --end;

      if (!swapped) {
        break;
      }

      swapped = false;

      for (let i = end; i > start; i--) {
        let shouldSwap = false;

        if (field) {
          const previousValue = getFieldValue(
            result[i - 1] as T,
            field,
          ) as number;
          const currentValue = getFieldValue(result[i] as T, field) as number;

          shouldSwap = this.ascending
            ? previousValue > currentValue
            : previousValue < currentValue;
        } else {
          shouldSwap = this.ascending
            ? result[i - 1] > result[i]
            : result[i - 1] < result[i];
        }
        if (shouldSwap) {
          [result[i - 1], result[i]] = [result[i], result[i - 1]];
          swapped = true;
        }
      }
      ++start;
    } while (swapped);

    const orderComplement = OrderBy(result, field);
    return Object.assign(result, { ...orderComplement });
  }
}
