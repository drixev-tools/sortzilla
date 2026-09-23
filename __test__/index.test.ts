import { describe, it, expect } from 'vitest';
import {
  bitonicSort,
  bubbleSort,
  bucketSort,
  cocktailShakerSort,
  combSort,
  countingSort,
  cycleSort,
  gnomeSort,
  heapSort,
  insertionSort,
  mergeSort,
  quickSort,
  radixSort,
  selectionSort,
  shellSort,
  timSort,
  treeSort,
} from '../index';

describe('Sort using index import ', () => {
  const objectArray = [
    { name: 'banana', value: 5 },
    { name: 'apple', value: 3 },
    { name: 'cherry', value: 8 },
    { name: 'date', value: 4 },
  ];

  const stringArray = ['banana', 'cherry', 'apple', 'date'];
  const numberArray = [5, 3, 8, 4];

  describe('bitonicSort', () => {
    it('Should sort string array', () => {
      const result = bitonicSort({ array: stringArray });

      expect([...result]).toEqual(['apple', 'banana', 'cherry', 'date']);
    });

    it('Should sort number array', () => {
      const result = bitonicSort({ array: numberArray });

      expect([...result]).toEqual([3, 4, 5, 8]);
    });

    it('Should sort object array', () => {
      const result = bitonicSort({ array: objectArray, field: 'value' });

      expect([...result]).toEqual([
        { name: 'apple', value: 3 },
        { name: 'date', value: 4 },
        { name: 'banana', value: 5 },
        { name: 'cherry', value: 8 },
      ]);
    });
  });

  describe('bubbleSort', () => {
    it('Should sort string array', () => {
      const result = bubbleSort({ array: stringArray, ascending: true });

      expect([...result]).toEqual(['apple', 'banana', 'cherry', 'date']);
    });

    it('Should sort number array', () => {
      const result = bubbleSort({ array: numberArray });

      expect([...result]).toEqual([3, 4, 5, 8]);
    });

    it('Should sort object array', () => {
      const result = bubbleSort({ array: objectArray, field: 'value' });

      expect([...result]).toEqual([
        { name: 'apple', value: 3 },
        { name: 'date', value: 4 },
        { name: 'banana', value: 5 },
        { name: 'cherry', value: 8 },
      ]);
    });
  });

  describe('bucketSort', () => {
    it('Should sort number array', () => {
      const result = bucketSort({ array: numberArray });

      expect([...result]).toEqual([3, 4, 5, 8]);
    });

    it('Should sort object array', () => {
      const result = bucketSort({ array: objectArray, field: 'value' });

      expect([...result]).toEqual([
        { name: 'apple', value: 3 },
        { name: 'date', value: 4 },
        { name: 'banana', value: 5 },
        { name: 'cherry', value: 8 },
      ]);
    });
  });

  describe('cocktailShakerSort', () => {
    it('Should sort string array', () => {
      const result = cocktailShakerSort({ array: stringArray });

      expect([...result]).toEqual(['apple', 'banana', 'cherry', 'date']);
    });

    it('Should sort number array', () => {
      const result = cocktailShakerSort({ array: numberArray });

      expect([...result]).toEqual([3, 4, 5, 8]);
    });

    it('Should sort object array', () => {
      const result = cocktailShakerSort({ array: objectArray, field: 'value' });

      expect([...result]).toEqual([
        { name: 'apple', value: 3 },
        { name: 'date', value: 4 },
        { name: 'banana', value: 5 },
        { name: 'cherry', value: 8 },
      ]);
    });
  });

  describe('combSort', () => {
    it('Should sort string array', () => {
      const result = combSort({ array: stringArray });

      expect([...result]).toEqual(['apple', 'banana', 'cherry', 'date']);
    });

    it('Should sort number array', () => {
      const result = combSort({ array: numberArray });

      expect([...result]).toEqual([3, 4, 5, 8]);
    });

    it('Should sort object array', () => {
      const result = combSort({ array: objectArray, field: 'value' });

      expect([...result]).toEqual([
        { name: 'apple', value: 3 },
        { name: 'date', value: 4 },
        { name: 'banana', value: 5 },
        { name: 'cherry', value: 8 },
      ]);
    });
  });

  describe('countingSort', () => {
    it('Should sort string array', () => {
      const result = countingSort({ array: stringArray });

      expect([...result]).toEqual(['apple', 'banana', 'cherry', 'date']);
    });

    it('Should sort number array', () => {
      const result = countingSort({ array: numberArray });

      expect([...result]).toEqual([3, 4, 5, 8]);
    });

    it('Should sort object array', () => {
      const result = countingSort({ array: objectArray, field: 'value' });

      expect([...result]).toEqual([
        { name: 'apple', value: 3 },
        { name: 'date', value: 4 },
        { name: 'banana', value: 5 },
        { name: 'cherry', value: 8 },
      ]);
    });
  });

  describe('cycleSort', () => {
    it('Should sort string array', () => {
      const result = cycleSort({ array: stringArray });

      expect([...result]).toEqual(['apple', 'banana', 'cherry', 'date']);
    });

    it('Should sort number array', () => {
      const result = cycleSort({ array: numberArray });

      expect([...result]).toEqual([3, 4, 5, 8]);
    });

    it('Should sort object array', () => {
      const result = cycleSort({ array: objectArray, field: 'value' });

      expect([...result]).toEqual([
        { name: 'apple', value: 3 },
        { name: 'date', value: 4 },
        { name: 'banana', value: 5 },
        { name: 'cherry', value: 8 },
      ]);
    });
  });

  describe('gnomeSort', () => {
    it('Should sort string array', () => {
      const result = gnomeSort({ array: stringArray });

      expect([...result]).toEqual(['apple', 'banana', 'cherry', 'date']);
    });

    it('Should sort number array', () => {
      const result = gnomeSort({ array: numberArray });

      expect([...result]).toEqual([3, 4, 5, 8]);
    });

    it('Should sort object array', () => {
      const result = gnomeSort({ array: objectArray, field: 'value' });

      expect([...result]).toEqual([
        { name: 'apple', value: 3 },
        { name: 'date', value: 4 },
        { name: 'banana', value: 5 },
        { name: 'cherry', value: 8 },
      ]);
    });
  });

  describe('heapSort', () => {
    it('Should sort string array', () => {
      const result = heapSort({ array: stringArray });

      expect([...result]).toEqual(['apple', 'banana', 'cherry', 'date']);
    });

    it('Should sort number array', () => {
      const result = heapSort({ array: numberArray });

      expect([...result]).toEqual([3, 4, 5, 8]);
    });

    it('Should sort object array', () => {
      const result = heapSort({ array: objectArray, field: 'value' });

      expect([...result]).toEqual([
        { name: 'apple', value: 3 },
        { name: 'date', value: 4 },
        { name: 'banana', value: 5 },
        { name: 'cherry', value: 8 },
      ]);
    });
  });

  describe('insertionSort', () => {
    it('Should sort string array', () => {
      const result = insertionSort({ array: stringArray });

      expect([...result]).toEqual(['apple', 'banana', 'cherry', 'date']);
    });

    it('Should sort number array', () => {
      const result = insertionSort({ array: numberArray });

      expect([...result]).toEqual([3, 4, 5, 8]);
    });

    it('Should sort object array', () => {
      const result = insertionSort({ array: objectArray, field: 'value' });

      expect([...result]).toEqual([
        { name: 'apple', value: 3 },
        { name: 'date', value: 4 },
        { name: 'banana', value: 5 },
        { name: 'cherry', value: 8 },
      ]);
    });
  });

  describe('mergeSort', () => {
    it('Should sort string array', () => {
      const result = mergeSort({ array: stringArray, ascending: true });

      expect([...result]).toEqual(['apple', 'banana', 'cherry', 'date']);
    });

    it('Should sort number array', () => {
      const result = mergeSort({ array: numberArray });

      expect([...result]).toEqual([3, 4, 5, 8]);
    });

    it('Should sort object array', () => {
      const result = mergeSort({ array: objectArray, field: 'value' });

      expect([...result]).toEqual([
        { name: 'apple', value: 3 },
        { name: 'date', value: 4 },
        { name: 'banana', value: 5 },
        { name: 'cherry', value: 8 },
      ]);
    });

    it('Should sort object array', () => {
      const result = mergeSort({
        array: [
          { id: 3, name: 'Alice' },
          { id: 1, name: 'Bob' },
          { id: 2, name: 'Charlie' },
        ],
        field: 'id',
        ascending: true,
      });

      expect([...result]).toEqual([
        { id: 1, name: 'Bob' },
        { id: 2, name: 'Charlie' },
        { id: 3, name: 'Alice' },
      ]);
    });
  });

  describe('quickSort', () => {
    it('Should sort string array', () => {
      const result = quickSort({ array: stringArray });

      expect([...result]).toEqual(['apple', 'banana', 'cherry', 'date']);
    });

    it('Should sort number array', () => {
      const result = quickSort({ array: numberArray });

      expect([...result]).toEqual([3, 4, 5, 8]);
    });

    it('Should sort object array', () => {
      const result = quickSort({ array: objectArray, field: 'value' });

      expect([...result]).toEqual([
        { name: 'apple', value: 3 },
        { name: 'date', value: 4 },
        { name: 'banana', value: 5 },
        { name: 'cherry', value: 8 },
      ]);
    });
  });

  describe('radixSort', () => {
    it('Should sort number array', () => {
      const result = radixSort({ array: numberArray });

      expect([...result]).toEqual([3, 4, 5, 8]);
    });

    it('Should sort object array', () => {
      const result = radixSort({ array: objectArray, field: 'value' });

      expect([...result]).toEqual([
        { name: 'apple', value: 3 },
        { name: 'date', value: 4 },
        { name: 'banana', value: 5 },
        { name: 'cherry', value: 8 },
      ]);
    });
  });

  describe('selectionSort', () => {
    it('Should sort string array', () => {
      const result = selectionSort({ array: stringArray });

      expect([...result]).toEqual(['apple', 'banana', 'cherry', 'date']);
    });

    it('Should sort number array', () => {
      const result = selectionSort({ array: numberArray });

      expect([...result]).toEqual([3, 4, 5, 8]);
    });

    it('Should sort object array', () => {
      const result = selectionSort({ array: objectArray, field: 'value' });

      expect([...result]).toEqual([
        { name: 'apple', value: 3 },
        { name: 'date', value: 4 },
        { name: 'banana', value: 5 },
        { name: 'cherry', value: 8 },
      ]);
    });
  });

  describe('shellSort', () => {
    it('Should sort string array', () => {
      const result = shellSort({ array: stringArray });

      expect([...result]).toEqual(['apple', 'banana', 'cherry', 'date']);
    });

    it('Should sort number array', () => {
      const result = shellSort({ array: numberArray });

      expect([...result]).toEqual([3, 4, 5, 8]);
    });

    it('Should sort object array', () => {
      const result = shellSort({ array: objectArray, field: 'value' });

      expect([...result]).toEqual([
        { name: 'apple', value: 3 },
        { name: 'date', value: 4 },
        { name: 'banana', value: 5 },
        { name: 'cherry', value: 8 },
      ]);
    });
  });

  describe('timSort', () => {
    it('Should sort string array', () => {
      const result = timSort({ array: stringArray });

      expect([...result]).toEqual(['apple', 'banana', 'cherry', 'date']);
    });

    it('Should sort number array', () => {
      const result = timSort({ array: numberArray });

      expect([...result]).toEqual([3, 4, 5, 8]);
    });

    it('Should sort object array', () => {
      const result = timSort({ array: objectArray, field: 'value' });

      expect([...result]).toEqual([
        { name: 'apple', value: 3 },
        { name: 'date', value: 4 },
        { name: 'banana', value: 5 },
        { name: 'cherry', value: 8 },
      ]);
    });
  });

  describe('treeSort', () => {
    it('Should sort string array', () => {
      const result = treeSort({ array: stringArray });

      expect([...result]).toEqual(['apple', 'banana', 'cherry', 'date']);
    });

    it('Should sort number array', () => {
      const result = treeSort({ array: numberArray });

      expect([...result]).toEqual([3, 4, 5, 8]);
    });

    it('Should sort object array', () => {
      const result = treeSort({ array: objectArray, field: 'value' });

      expect([...result]).toEqual([
        { name: 'apple', value: 3 },
        { name: 'date', value: 4 },
        { name: 'banana', value: 5 },
        { name: 'cherry', value: 8 },
      ]);
    });
  });

  describe('does not mutate the caller-provided array', () => {
    const sorters: Record<string, (props: { array: number[] }) => unknown> = {
      bitonicSort,
      bubbleSort,
      bucketSort,
      cocktailShakerSort,
      combSort,
      countingSort,
      cycleSort,
      gnomeSort,
      heapSort,
      insertionSort,
      mergeSort,
      quickSort,
      radixSort,
      selectionSort,
      shellSort,
      timSort,
      treeSort,
    };

    for (const [name, sortFn] of Object.entries(sorters)) {
      it(`${name} leaves the input array untouched`, () => {
        const original = [5, 3, 8, 1];
        const originalCopy = [...original];

        sortFn({ array: original });

        expect(original).toEqual(originalCopy);
      });
    }
  });
});
