import { describe, expect, it } from 'vitest';
import RadixSort from '../src/sorts/RadixSort';

type MockObjectType = {
  name: string;
  value: number;
};

describe('Radix Sort', () => {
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
  ];

  describe('Sort by default', () => {
    it('Should sort the array number', () => {
      const radixSort = new RadixSort();
      const sorted = radixSort.sort(arrayToBeSorted);
      const result = [...sorted];

      const expected = [3, 4, 5, 8];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by number', () => {
      const radixSort = new RadixSort<MockObjectType>();
      const sorted = radixSort.sort(mockObjectToBeSorted, 'value');
      const result = [...sorted];

      const expected = [
        { name: 'apple', value: 3 },
        { name: 'date', value: 4 },
        { name: 'banana', value: 5 },
        { name: 'cherry', value: 8 },
      ];
      expect(result).toEqual(expected);
    });

    it('Should not sort the array of strings and must throw error', () => {
      const radixSort = new RadixSort();

      const fn = () => {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        //@ts-expect-error
        radixSort.sort(stringArray);
      };

      expect(fn).toThrow('RadixSort only supports arrays of numbers.');
    });

    it('Should not sort a string field and must throw error', () => {
      const radixSort = new RadixSort<{ name: string; status: string }>();

      const fn = () => {
        radixSort.sort(objectStringArray, 'status');
      };

      expect(fn).toThrow('RadixSort only supports number fields.');
    });
  });

  describe('Sort using constructor', () => {
    it('Should sort the array number ascending', () => {
      const radixSort = new RadixSort({ ascending: true });
      const sorted = radixSort.sort(arrayToBeSorted);
      const result = [...sorted];

      const expected = [3, 4, 5, 8];
      expect(result).toEqual(expected);
    });

    it('Should sort the array number descending', () => {
      const radixSort = new RadixSort({ ascending: false });
      const sorted = radixSort.sort(arrayToBeSorted);
      const result = [...sorted];

      const expected = [8, 5, 4, 3];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by number ascending', () => {
      const radixSort = new RadixSort<MockObjectType>({ ascending: true });
      const sorted = radixSort.sort(mockObjectToBeSorted, 'value');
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
      const radixSort = new RadixSort<MockObjectType>({ ascending: false });
      const sorted = radixSort.sort(mockObjectToBeSorted, 'value');
      const result = [...sorted];

      const expected = [
        { name: 'cherry', value: 8 },
        { name: 'banana', value: 5 },
        { name: 'date', value: 4 },
        { name: 'apple', value: 3 },
      ];
      expect(result).toEqual(expected);
    });
  });

  describe('Edge cases', () => {
    it('Should return empty array when sorting an empty array', () => {
      const radixSort = new RadixSort();
      const sorted = radixSort.sort([]);
      const result = [...sorted];
      expect(result).toEqual([]);
    });

    it('Should return empty array when sorting an empty object array', () => {
      const radixSort = new RadixSort<MockObjectType>();
      const sorted = radixSort.sort([], 'value');
      const result = [...sorted];
      expect(result).toEqual([]);
    });

    it('Should sort negative numbers ascending using a min-offset shift', () => {
      const radixSort = new RadixSort();
      const sorted = radixSort.sort([3, -1, 2, -5, 0]);
      const result = [...sorted];

      const expected = [-5, -1, 0, 2, 3];
      expect(result).toEqual(expected);
    });

    it('Should sort negative numbers descending using a min-offset shift', () => {
      const radixSort = new RadixSort({ ascending: false });
      const sorted = radixSort.sort([3, -1, 2, -5, 0]);
      const result = [...sorted];

      const expected = [3, 2, 0, -1, -5];
      expect(result).toEqual(expected);
    });

    it('Should throw when a number is not an integer', () => {
      const radixSort = new RadixSort();
      const fn = () => radixSort.sort([1, 2.5, 3]);
      expect(fn).toThrow('RadixSort only supports integer numbers.');
    });

    it('Should throw when an object field is not an integer', () => {
      const radixSort = new RadixSort<MockObjectType>();
      const fn = () =>
        radixSort.sort(
          [
            { name: 'a', value: 1 },
            { name: 'b', value: 2.5 },
          ],
          'value',
        );
      expect(fn).toThrow('RadixSort only supports integer numbers.');
    });

    it('Should correctly sort duplicate/tied values across multiple digit passes ascending', () => {
      const radixSort = new RadixSort();
      const sorted = radixSort.sort([121, 21, 21, 5]);
      const result = [...sorted];

      const expected = [5, 21, 21, 121];
      expect(result).toEqual(expected);
    });

    it('Should correctly sort duplicate/tied values across multiple digit passes descending', () => {
      const radixSort = new RadixSort({ ascending: false });
      const sorted = radixSort.sort([121, 21, 21, 5]);
      const result = [...sorted];

      const expected = [121, 21, 21, 5];
      expect(result).toEqual(expected);
    });

    it('Should keep the original relative order of objects with a tied field value when sorting descending', () => {
      const radixSort = new RadixSort<{ id: number; value: number }>({
        ascending: false,
      });
      const sorted = radixSort.sort(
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

    it('Should sort an array with a single element', () => {
      const radixSort = new RadixSort();
      const sorted = radixSort.sort([42]);
      const result = [...sorted];

      expect(result).toEqual([42]);
    });

    it('Should return the array unchanged when every element is equal', () => {
      const radixSort = new RadixSort();
      const sorted = radixSort.sort([7, 7, 7, 7]);
      const result = [...sorted];

      expect(result).toEqual([7, 7, 7, 7]);
    });

    it('Should correctly sort integers near Number.MAX_SAFE_INTEGER without precision loss', () => {
      const radixSort = new RadixSort();
      const arr = [
        Number.MAX_SAFE_INTEGER,
        Number.MAX_SAFE_INTEGER - 1,
        Number.MAX_SAFE_INTEGER - 100,
        0,
        1,
      ];
      const sorted = radixSort.sort([...arr]);
      const result = [...sorted];

      const expected = [...arr].sort((a, b) => a - b);
      expect(result).toEqual(expected);
    });

    it('Should sort a mix of negative and positive numbers descending', () => {
      const radixSort = new RadixSort({ ascending: false });
      const sorted = radixSort.sort([-100, 50, -3, 0, 99, -50]);
      const result = [...sorted];

      const expected = [99, 50, 0, -3, -50, -100];
      expect(result).toEqual(expected);
    });

    it('Should throw a predictable error when the array contains NaN', () => {
      const radixSort = new RadixSort();
      const fn = () => radixSort.sort([1, NaN, 3]);

      expect(fn).toThrow('RadixSort only supports integer numbers.');
    });

    it('Should sort -0 as equivalent to 0 without misplacing it', () => {
      const radixSort = new RadixSort();
      const sorted = radixSort.sort([-0, 1, -1, 0]);
      const result = [...sorted];

      expect(result).toEqual([-1, -0, 0, 1]);
    });
  });
});
