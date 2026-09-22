import { ISortAlgorithm } from '../interfaces/IAlgorithmSort';
import { IOrderSort } from '../interfaces/IOrderSort';
import { SortProp } from '../typeProps';
import { getCurrentValue } from '../utils/getter';
import { validateArray } from '../utils/validation';
import { OrderBy } from './orderBy/orderBy';

// Classic Shell sort (shrinking-gap generalization of insertion sort) is
// NOT a stable sort in general: elements with equal keys can be reordered
// relative to each other across different gap passes, even though no
// single pass ever swaps two equal elements directly. Unlike every
// comparison-based sort elsewhere in this library, callers should not
// rely on tie order being preserved.
export default class ShellSort<T extends string | number | object>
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

    for (
      let gap = Math.floor(result.length / 2);
      gap > 0;
      gap = Math.floor(gap / 2)
    ) {
      for (let i = gap; i < result.length; i++) {
        const key = getCurrentValue(result[i], field);
        const keyObject = result[i];

        let j = i - gap;

        // Move elements of result[0..i-gap], that are greater than key,
        // to gap positions ahead of their current position
        while (
          j >= 0 &&
          (this.ascending
            ? getCurrentValue(result[j], field) > key
            : getCurrentValue(result[j], field) < key)
        ) {
          result[j + gap] = result[j];
          j -= gap;
        }
        result[j + gap] = field ? keyObject : key;
      }
    }

    const orderComplement = OrderBy(result, field);
    return Object.assign(result, { ...orderComplement });
  }
}
