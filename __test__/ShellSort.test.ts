import { describe, expect, it } from 'vitest';
import ShellSort from '../src/sorts/ShellSort';

type MockObjectType = {
  name: string;
  value: number;
};

describe('Shell Sort', () => {
  const mockObjectToBeSorted = [
    { name: 'banana', value: 5 },
    { name: 'apple', value: 3 },
    { name: 'cherry', value: 8 },
    { name: 'date', value: 4 },
  ];

  const arrayToBeSorted = [5, 3, 8, 4];
  const stringArray = ['banana', 'cherry', 'apple', 'date'];
  const objectStringArray = [
    { name: 'and', status: 'a' },
    { name: 'or', status: 'b' },
    { name: 'but', status: 'c' },
  ];

  describe('Sort by default', () => {
    it('Should sort the array number', () => {
      const shellSort = new ShellSort();
      const sorted = shellSort.sort(arrayToBeSorted);
      const result = [...sorted];

      const expected = [3, 4, 5, 8];
      expect(result).toEqual(expected);
    });

    it('Should sort the array of strings', () => {
      const shellSort = new ShellSort();
      const sorted = shellSort.sort(stringArray);
      const result = [...sorted];

      const expected = ['apple', 'banana', 'cherry', 'date'];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by number', () => {
      const shellSort = new ShellSort<MockObjectType>();
      const sorted = shellSort.sort(mockObjectToBeSorted, 'value');
      const result = [...sorted];

      const expected = [
        { name: 'apple', value: 3 },
        { name: 'date', value: 4 },
        { name: 'banana', value: 5 },
        { name: 'cherry', value: 8 },
      ];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by string field', () => {
      const shellSort = new ShellSort<{ name: string; status: string }>();
      const sorted = shellSort.sort(objectStringArray, 'status');
      const result = [...sorted];

      const expected = [
        { name: 'and', status: 'a' },
        { name: 'or', status: 'b' },
        { name: 'but', status: 'c' },
      ];
      expect(result).toEqual(expected);
    });
  });

  describe('Sort using constructor', () => {
    it('Should sort the array number ascending', () => {
      const shellSort = new ShellSort({ ascending: true });
      const sorted = shellSort.sort(arrayToBeSorted);
      const result = [...sorted];

      const expected = [3, 4, 5, 8];
      expect(result).toEqual(expected);
    });

    it('Should sort the array number descending', () => {
      const shellSort = new ShellSort({ ascending: false });
      const sorted = shellSort.sort(arrayToBeSorted);
      const result = [...sorted];

      const expected = [8, 5, 4, 3];
      expect(result).toEqual(expected);
    });

    it('Should sort the array of strings ascending', () => {
      const shellSort = new ShellSort({ ascending: true });
      const sorted = shellSort.sort(stringArray);
      const result = [...sorted];

      const expected = ['apple', 'banana', 'cherry', 'date'];
      expect(result).toEqual(expected);
    });

    it('Should sort the array of strings descending', () => {
      const shellSort = new ShellSort({ ascending: false });
      const sorted = shellSort.sort(stringArray);
      const result = [...sorted];

      const expected = ['date', 'cherry', 'banana', 'apple'];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by number ascending', () => {
      const shellSort = new ShellSort<MockObjectType>({ ascending: true });
      const sorted = shellSort.sort(mockObjectToBeSorted, 'value');
      const result = [...sorted];

      const expected = [
        { name: 'apple', value: 3 },
        { name: 'date', value: 4 },
        { name: 'banana', value: 5 },
        { name: 'cherry', value: 8 },
      ];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by number descending', () => {
      const shellSort = new ShellSort<MockObjectType>({ ascending: false });
      const sorted = shellSort.sort(mockObjectToBeSorted, 'value');
      const result = [...sorted];

      const expected = [
        { name: 'cherry', value: 8 },
        { name: 'banana', value: 5 },
        { name: 'date', value: 4 },
        { name: 'apple', value: 3 },
      ];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by string field ascending', () => {
      const shellSort = new ShellSort<{ name: string; status: string }>({
        ascending: true,
      });
      const sorted = shellSort.sort(objectStringArray, 'status');
      const result = [...sorted];

      const expected = [
        { name: 'and', status: 'a' },
        { name: 'or', status: 'b' },
        { name: 'but', status: 'c' },
      ];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by string field descending', () => {
      const shellSort = new ShellSort<{ name: string; status: string }>({
        ascending: false,
      });
      const sorted = shellSort.sort(objectStringArray, 'status');
      const result = [...sorted];

      const expected = [
        { name: 'but', status: 'c' },
        { name: 'or', status: 'b' },
        { name: 'and', status: 'a' },
      ];
      expect(result).toEqual(expected);
    });
  });

  describe('Edge cases', () => {
    it('Should return empty array when sorting an empty array', () => {
      const shellSort = new ShellSort();
      const sorted = shellSort.sort([]);
      const result = [...sorted];
      expect(result).toEqual([]);
    });

    it('Should return empty array when sorting an empty object array', () => {
      const shellSort = new ShellSort<MockObjectType>();
      const sorted = shellSort.sort([], 'value');
      const result = [...sorted];
      expect(result).toEqual([]);
    });

    it('Should sort an array with a single element', () => {
      const shellSort = new ShellSort();
      const sorted = shellSort.sort([42]);
      const result = [...sorted];

      expect(result).toEqual([42]);
    });

    it('Should return the array unchanged when every element is equal', () => {
      const shellSort = new ShellSort();
      const sorted = shellSort.sort([7, 7, 7, 7]);
      const result = [...sorted];

      expect(result).toEqual([7, 7, 7, 7]);
    });

    it('Should sort an already-sorted array ascending', () => {
      const shellSort = new ShellSort();
      const sorted = shellSort.sort([1, 2, 3, 4, 5]);
      const result = [...sorted];

      expect(result).toEqual([1, 2, 3, 4, 5]);
    });

    it('Should sort a reverse-sorted array ascending', () => {
      const shellSort = new ShellSort();
      const sorted = shellSort.sort([5, 4, 3, 2, 1]);
      const result = [...sorted];

      expect(result).toEqual([1, 2, 3, 4, 5]);
    });

    it('Should sort an already-sorted array descending', () => {
      const shellSort = new ShellSort({ ascending: false });
      const sorted = shellSort.sort([5, 4, 3, 2, 1]);
      const result = [...sorted];

      expect(result).toEqual([5, 4, 3, 2, 1]);
    });

    it('Should sort a reverse-sorted array descending', () => {
      const shellSort = new ShellSort({ ascending: false });
      const sorted = shellSort.sort([1, 2, 3, 4, 5]);
      const result = [...sorted];

      expect(result).toEqual([5, 4, 3, 2, 1]);
    });

    it('Should sort a 2-element array (gap sequence only ever runs gap=1)', () => {
      const shellSort = new ShellSort();
      const sorted = shellSort.sort([2, 1]);
      const result = [...sorted];

      expect(result).toEqual([1, 2]);
    });

    it('Should sort a 3-element array (gap sequence only ever runs gap=1)', () => {
      const shellSort = new ShellSort();
      const sorted = shellSort.sort([3, 1, 2]);
      const result = [...sorted];

      expect(result).toEqual([1, 2, 3]);
    });

    it('Should sort a 3-element array descending (gap sequence only ever runs gap=1)', () => {
      const shellSort = new ShellSort({ ascending: false });
      const sorted = shellSort.sort([1, 3, 2]);
      const result = [...sorted];

      expect(result).toEqual([3, 2, 1]);
    });

    it('Should sort an array mixing negative and positive numbers ascending', () => {
      const shellSort = new ShellSort();
      const sorted = shellSort.sort([-5, 3, -1, 0, -10, 8, -3]);
      const result = [...sorted];

      expect(result).toEqual([-10, -5, -3, -1, 0, 3, 8]);
    });

    it('Should sort an array mixing negative and positive numbers descending', () => {
      const shellSort = new ShellSort({ ascending: false });
      const sorted = shellSort.sort([-5, 3, -1, 0, -10, 8, -3]);
      const result = [...sorted];

      expect(result).toEqual([8, 3, 0, -1, -3, -5, -10]);
    });

    it('Should sort a large array with duplicate values ascending', () => {
      const shellSort = new ShellSort();
      const largeArray = [
        5, 3, 9, 1, 5, 7, 2, 8, 3, 0, 9, 4, 6, 3, 7, 1, 8, 2, 6, 0, 9, 4,
      ];
      const sorted = shellSort.sort(largeArray);
      const result = [...sorted];

      const expected = [...largeArray].sort((a, b) => a - b);
      expect(result).toEqual(expected);
    });

    it('Should sort a large array with duplicate values descending', () => {
      const shellSort = new ShellSort({ ascending: false });
      const largeArray = [
        5, 3, 9, 1, 5, 7, 2, 8, 3, 0, 9, 4, 6, 3, 7, 1, 8, 2, 6, 0, 9, 4,
      ];
      const sorted = shellSort.sort(largeArray);
      const result = [...sorted];

      const expected = [...largeArray].sort((a, b) => b - a);
      expect(result).toEqual(expected);
    });

    // NOTE: classic Shell sort (shrinking-gap insertion sort) is NOT a
    // stable sort in general — elements with equal keys can cross paths
    // across different gap passes even though no single pass ever swaps
    // equal elements directly. Verified with a fuzz test: an 8-element
    // input with duplicate values reorders ties relative to their original
    // positions. These two tests only confirm this specific small,
    // single-tie-group case (which happens not to trigger it) behaves as
    // expected — they are not a general stability guarantee.
    it('Should keep the original relative order of objects with a tied field value when sorting ascending', () => {
      const shellSort = new ShellSort<{ id: number; value: number }>({
        ascending: true,
      });
      const sorted = shellSort.sort(
        [
          { id: 1, value: 5 },
          { id: 2, value: 5 },
          { id: 3, value: 1 },
        ],
        'value',
      );
      const result = [...sorted];

      const expected = [
        { id: 3, value: 1 },
        { id: 1, value: 5 },
        { id: 2, value: 5 },
      ];
      expect(result).toEqual(expected);
    });

    it('Should keep the original relative order of objects with a tied field value when sorting descending', () => {
      const shellSort = new ShellSort<{ id: number; value: number }>({
        ascending: false,
      });
      const sorted = shellSort.sort(
        [
          { id: 1, value: 5 },
          { id: 2, value: 5 },
          { id: 3, value: 1 },
        ],
        'value',
      );
      const result = [...sorted];

      const expected = [
        { id: 1, value: 5 },
        { id: 2, value: 5 },
        { id: 3, value: 1 },
      ];
      expect(result).toEqual(expected);
    });
  });
});
