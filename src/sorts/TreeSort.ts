import { ISortAlgorithm } from '../interfaces/IAlgorithmSort';
import { IOrderSort } from '../interfaces/IOrderSort';
import { SortProp } from '../typeProps';
import { getCurrentValue } from '../utils/getter';
import { validateArray } from '../utils/validation';
import { OrderBy } from './orderBy/orderBy';

const NO_NODE = -1;

// Tree sort inserts every element into an unbalanced binary search tree and
// reads it back with an in-order traversal. It is a stable sort: equal keys
// always go to the right subtree, so ties keep their original relative order
// (descending inverts the comparison instead of reversing the output).
// O(n log n) on average, but O(n²) when the input is already sorted (the tree
// degenerates into a linked list). It needs O(n) extra space for the nodes.
// Insertion and traversal are iterative, so a degenerate tree of any depth
// cannot overflow the call stack.
export default class TreeSort<T extends string | number | object>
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
    const length = result.length;

    // Node i holds result[i]; children are stored as node indexes
    const keys = result.map((item) => getCurrentValue(item, field));
    const left = new Int32Array(length).fill(NO_NODE);
    const right = new Int32Array(length).fill(NO_NODE);
    const ascending = this.ascending;

    for (let node = 1; node < length; node++) {
      let current = 0;

      while (true) {
        // Left only when the new key must come strictly before this one
        const goLeft = ascending
          ? keys[node] < keys[current]
          : keys[node] > keys[current];
        const next = goLeft ? left[current] : right[current];

        if (next === NO_NODE) {
          if (goLeft) {
            left[current] = node;
          } else {
            right[current] = node;
          }
          break;
        }

        current = next;
      }
    }

    // In-order traversal with an explicit stack
    const sorted: T[] = [];
    const stack = new Int32Array(length);
    let top = 0;
    let current = length > 0 ? 0 : NO_NODE;

    while (current !== NO_NODE || top > 0) {
      while (current !== NO_NODE) {
        stack[top++] = current;
        current = left[current];
      }

      current = stack[--top];
      sorted.push(result[current]);
      current = right[current];
    }

    for (let i = 0; i < length; i++) {
      result[i] = sorted[i];
    }

    const orderComplement = OrderBy(result, field);
    return Object.assign(result, { ...orderComplement });
  }
}
