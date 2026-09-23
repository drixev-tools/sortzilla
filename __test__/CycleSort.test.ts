import { describe, expect, it } from 'vitest';
import CycleSort from '../src/sorts/CycleSort';

type MockObjectType = {
  name: string;
  value: number;
};

function makeRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

describe('Cycle Sort', () => {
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
      const cycleSort = new CycleSort();
      const sorted = cycleSort.sort(arrayToBeSorted);
      const result = [...sorted];

      const expected = [3, 4, 5, 8];
      expect(result).toEqual(expected);
    });

    it('Should sort the array of strings', () => {
      const cycleSort = new CycleSort();
      const sorted = cycleSort.sort(stringArray);
      const result = [...sorted];

      const expected = ['apple', 'banana', 'cherry', 'date'];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by number', () => {
      const cycleSort = new CycleSort<MockObjectType>();
      const sorted = cycleSort.sort(mockObjectToBeSorted, 'value');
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
      const cycleSort = new CycleSort<{ name: string; status: string }>();
      const sorted = cycleSort.sort(objectStringArray, 'status');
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
      const cycleSort = new CycleSort({ ascending: true });
      const sorted = cycleSort.sort(arrayToBeSorted);
      const result = [...sorted];

      const expected = [3, 4, 5, 8];
      expect(result).toEqual(expected);
    });

    it('Should sort the array number descending', () => {
      const cycleSort = new CycleSort({ ascending: false });
      const sorted = cycleSort.sort(arrayToBeSorted);
      const result = [...sorted];

      const expected = [8, 5, 4, 3];
      expect(result).toEqual(expected);
    });

    it('Should sort the array of strings ascending', () => {
      const cycleSort = new CycleSort({ ascending: true });
      const sorted = cycleSort.sort(stringArray);
      const result = [...sorted];

      const expected = ['apple', 'banana', 'cherry', 'date'];
      expect(result).toEqual(expected);
    });

    it('Should sort the array of strings descending', () => {
      const cycleSort = new CycleSort({ ascending: false });
      const sorted = cycleSort.sort(stringArray);
      const result = [...sorted];

      const expected = ['date', 'cherry', 'banana', 'apple'];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by number ascending', () => {
      const cycleSort = new CycleSort<MockObjectType>({ ascending: true });
      const sorted = cycleSort.sort(mockObjectToBeSorted, 'value');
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
      const cycleSort = new CycleSort<MockObjectType>({ ascending: false });
      const sorted = cycleSort.sort(mockObjectToBeSorted, 'value');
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
      const cycleSort = new CycleSort<{ name: string; status: string }>({
        ascending: true,
      });
      const sorted = cycleSort.sort(objectStringArray, 'status');
      const result = [...sorted];

      const expected = [
        { name: 'and', status: 'a' },
        { name: 'or', status: 'b' },
        { name: 'but', status: 'c' },
      ];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by string field descending', () => {
      const cycleSort = new CycleSort<{ name: string; status: string }>({
        ascending: false,
      });
      const sorted = cycleSort.sort(objectStringArray, 'status');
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
      const cycleSort = new CycleSort();
      const sorted = cycleSort.sort([]);
      const result = [...sorted];
      expect(result).toEqual([]);
    });

    it('Should return empty array when sorting an empty object array', () => {
      const cycleSort = new CycleSort<MockObjectType>();
      const sorted = cycleSort.sort([], 'value');
      const result = [...sorted];
      expect(result).toEqual([]);
    });

    it('Should sort an array with a single element', () => {
      const cycleSort = new CycleSort();
      const sorted = cycleSort.sort([42]);
      const result = [...sorted];

      expect(result).toEqual([42]);
    });

    it('Should return the array unchanged when every element is equal', () => {
      const cycleSort = new CycleSort();
      const sorted = cycleSort.sort([7, 7, 7, 7]);
      const result = [...sorted];

      expect(result).toEqual([7, 7, 7, 7]);
    });

    it('Should sort a 2-element array', () => {
      const cycleSort = new CycleSort();
      const sorted = cycleSort.sort([2, 1]);
      const result = [...sorted];

      expect(result).toEqual([1, 2]);
    });

    it('Should sort an already-sorted array ascending', () => {
      const cycleSort = new CycleSort();
      const sorted = cycleSort.sort([1, 2, 3, 4, 5]);
      const result = [...sorted];

      expect(result).toEqual([1, 2, 3, 4, 5]);
    });

    it('Should sort a reverse-sorted array ascending', () => {
      const cycleSort = new CycleSort();
      const sorted = cycleSort.sort([5, 4, 3, 2, 1]);
      const result = [...sorted];

      expect(result).toEqual([1, 2, 3, 4, 5]);
    });

    it('Should sort an already-sorted array descending', () => {
      const cycleSort = new CycleSort({ ascending: false });
      const sorted = cycleSort.sort([5, 4, 3, 2, 1]);
      const result = [...sorted];

      expect(result).toEqual([5, 4, 3, 2, 1]);
    });

    it('Should sort a reverse-sorted array descending', () => {
      const cycleSort = new CycleSort({ ascending: false });
      const sorted = cycleSort.sort([1, 2, 3, 4, 5]);
      const result = [...sorted];

      expect(result).toEqual([5, 4, 3, 2, 1]);
    });

    it('Should sort an array mixing negative and positive numbers ascending', () => {
      const cycleSort = new CycleSort();
      const sorted = cycleSort.sort([-5, 3, -1, 0, -10, 8, -3]);
      const result = [...sorted];

      expect(result).toEqual([-10, -5, -3, -1, 0, 3, 8]);
    });

    it('Should sort an array mixing negative and positive numbers descending', () => {
      const cycleSort = new CycleSort({ ascending: false });
      const sorted = cycleSort.sort([-5, 3, -1, 0, -10, 8, -3]);
      const result = [...sorted];

      expect(result).toEqual([8, 3, 0, -1, -3, -5, -10]);
    });

    it('Should sort floating point numbers', () => {
      const cycleSort = new CycleSort();
      const sorted = cycleSort.sort([0.5, -1.25, 3.75, 0.25, 2]);
      const result = [...sorted];

      expect(result).toEqual([-1.25, 0.25, 0.5, 2, 3.75]);
    });

    it('Should sort a large array with duplicate values ascending', () => {
      const cycleSort = new CycleSort();
      const largeArray = [
        5, 3, 9, 1, 5, 7, 2, 8, 3, 0, 9, 4, 6, 3, 7, 1, 8, 2, 6, 0, 9, 4,
      ];
      const sorted = cycleSort.sort(largeArray);
      const result = [...sorted];

      const expected = [...largeArray].sort((a, b) => a - b);
      expect(result).toEqual(expected);
    });

    it('Should sort a large array with duplicate values descending', () => {
      const cycleSort = new CycleSort({ ascending: false });
      const largeArray = [
        5, 3, 9, 1, 5, 7, 2, 8, 3, 0, 9, 4, 6, 3, 7, 1, 8, 2, 6, 0, 9, 4,
      ];
      const sorted = cycleSort.sort(largeArray);
      const result = [...sorted];

      const expected = [...largeArray].sort((a, b) => b - a);
      expect(result).toEqual(expected);
    });

    it('Should sort random arrays of different lengths against the native sort', () => {
      const random = makeRandom(42);

      for (const length of [2, 3, 10, 50, 200]) {
        const input = Array.from({ length }, () =>
          Math.floor(random() * 100 - 50),
        );

        const asc = [...new CycleSort().sort(input)];
        const desc = [...new CycleSort({ ascending: false }).sort(input)];

        expect(asc).toEqual([...input].sort((a, b) => a - b));
        expect(desc).toEqual([...input].sort((a, b) => b - a));
      }
    });
  });

  // NOTE: cycle sort is NOT stable — elements with equal keys can be
  // reordered relative to each other. These tests only check that ties are
  // grouped correctly and that no element is lost or duplicated.
  describe('Ties (unstable)', () => {
    it('Should order objects by the tied field and keep every element ascending', () => {
      const cycleSort = new CycleSort<{ id: number; value: number }>({
        ascending: true,
      });
      const sorted = cycleSort.sort(
        [
          { id: 1, value: 5 },
          { id: 2, value: 5 },
          { id: 3, value: 1 },
        ],
        'value',
      );
      const result = [...sorted];

      expect(result.map((item) => item.value)).toEqual([1, 5, 5]);
      expect(result.map((item) => item.id).sort()).toEqual([1, 2, 3]);
    });

    it('Should order objects by the tied field and keep every element descending', () => {
      const cycleSort = new CycleSort<{ id: number; value: number }>({
        ascending: false,
      });
      const sorted = cycleSort.sort(
        [
          { id: 1, value: 5 },
          { id: 2, value: 5 },
          { id: 3, value: 1 },
        ],
        'value',
      );
      const result = [...sorted];

      expect(result.map((item) => item.value)).toEqual([5, 5, 1]);
      expect(result.map((item) => item.id).sort()).toEqual([1, 2, 3]);
    });

    it('Should sort a larger array with many ties in both directions without losing elements', () => {
      const random = makeRandom(2024);
      const input = Array.from({ length: 300 }, (_, id) => ({
        id,
        value: Math.floor(random() * 6),
      }));

      for (const ascending of [true, false]) {
        const result = [
          ...new CycleSort<{ id: number; value: number }>({ ascending }).sort(
            input,
            'value',
          ),
        ];

        const expectedValues = input
          .map((item) => item.value)
          .sort((a, b) => (ascending ? a - b : b - a));

        expect(result.map((item) => item.value)).toEqual(expectedValues);
        expect(result.map((item) => item.id).sort((a, b) => a - b)).toEqual(
          input.map((item) => item.id),
        );
      }
    });
  });

  describe('Input handling', () => {
    it('Should not mutate the original array', () => {
      const cycleSort = new CycleSort();
      const original = [5, 3, 8, 1];
      const originalCopy = [...original];

      cycleSort.sort(original);

      expect(original).toEqual(originalCopy);
    });

    it('Should throw when the field does not exist in all objects', () => {
      const cycleSort = new CycleSort<MockObjectType>();

      expect(() =>
        cycleSort.sort(
          [{ name: 'apple', value: 1 }, { name: 'date' } as MockObjectType],
          'value',
        ),
      ).toThrow('Field "value" does not exist in all objects of the array.');
    });
  });
});
