import { describe, expect, it } from 'vitest';
import CountingSort from '../src/sorts/CountingSort';

type MockObjectType = {
  name: string;
  value: number;
};

describe('Counting Sort', () => {
  const mockObjectToBeSorted = [
    { name: 'banana', value: 5 },
    { name: 'apple', value: 3 },
    { name: 'cherry', value: 8 },
    { name: 'date', value: 4 },
  ];

  const stringArray = ['banana', 'cherry', 'apple', 'date'];
  const arrayToBeSorted = [5, 3, 8, 4];
  const booleanArray = [true, false, true];
  const objectBooleanArray = [
    { name: 'and', status: true },
    { name: 'or', status: false },
  ];

  describe('Sort by default', () => {
    it('Should sort the array number', () => {
      const countingSort = new CountingSort();
      const sorted = countingSort.sort(arrayToBeSorted);
      const result = [...sorted];

      const expected = [3, 4, 5, 8];
      expect(result).toEqual(expected);
    });

    it('Should sort the array string', () => {
      const countingSort = new CountingSort();
      const sorted = countingSort.sort(stringArray);
      const result = [...sorted];

      const expected = ['apple', 'banana', 'cherry', 'date'];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by string', () => {
      const countingSort = new CountingSort<MockObjectType>();
      const sorted = countingSort.sort(mockObjectToBeSorted, 'name');
      const result = [...sorted];

      const expected = [
        { name: 'apple', value: 3 },
        { name: 'banana', value: 5 },
        { name: 'cherry', value: 8 },
        { name: 'date', value: 4 },
      ];
      expect(result).toEqual(expected);
    });

    it('Should not sort the array boolean and must throw error', () => {
      const countingSort = new CountingSort();

      const fn = () => {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        //@ts-expect-error
        countingSort.sort(booleanArray);
      };

      expect(fn).toThrow(
        'CountingSort only supports arrays of numbers or strings',
      );
    });

    it('Should not sort the array boolean and must throw error using field', () => {
      const countingSort = new CountingSort<{
        name: string;
        status: boolean;
      }>();

      const fn = () => {
        countingSort.sort(objectBooleanArray, 'status');
      };

      expect(fn).toThrow('CountingSort only supports number or string fields');
    });

    it('Should sort the object by number', () => {
      const countingSort = new CountingSort<MockObjectType>();
      const sorted = countingSort.sort(mockObjectToBeSorted, 'value');
      const result = [...sorted];

      const expected = [
        { name: 'apple', value: 3 },
        { name: 'date', value: 4 },
        { name: 'banana', value: 5 },
        { name: 'cherry', value: 8 },
      ];
      expect(result).toEqual(expected);
    });
  });

  describe('Sort using constructor', () => {
    it('Should sort the array number', () => {
      const countingSort = new CountingSort({ ascending: false });
      const sorted = countingSort.sort(arrayToBeSorted);
      const result = [...sorted];

      const expected = [8, 5, 4, 3];
      expect(result).toEqual(expected);
    });

    it('Should sort the array number', () => {
      const countingSort = new CountingSort({
        ascending: true,
      });
      const sorted = countingSort.sort(arrayToBeSorted);
      const result = [...sorted];

      const expected = [3, 4, 5, 8];
      expect(result).toEqual(expected);
    });

    it('Should sort the array string', () => {
      const countingSort = new CountingSort({ ascending: false });
      const sorted = countingSort.sort(stringArray);
      const result = [...sorted];

      const expected = ['date', 'cherry', 'banana', 'apple'];
      expect(result).toEqual(expected);
    });

    it('Should sort the array string', () => {
      const countingSort = new CountingSort({
        ascending: true,
      });
      const sorted = countingSort.sort(stringArray);
      const result = [...sorted];

      const expected = ['apple', 'banana', 'cherry', 'date'];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by string', () => {
      const countingSort = new CountingSort<MockObjectType>({
        ascending: true,
      });
      const sorted = countingSort.sort(mockObjectToBeSorted, 'name');
      const result = [...sorted];

      const expected = [
        { name: 'apple', value: 3 },
        { name: 'banana', value: 5 },
        { name: 'cherry', value: 8 },
        { name: 'date', value: 4 },
      ];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by string', () => {
      const countingSort = new CountingSort<MockObjectType>({
        ascending: false,
      });
      const sorted = countingSort.sort(mockObjectToBeSorted, 'name');
      const result = [...sorted];

      const expected = [
        { name: 'date', value: 4 },
        { name: 'cherry', value: 8 },
        { name: 'banana', value: 5 },
        { name: 'apple', value: 3 },
      ];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by number', () => {
      const countingSort = new CountingSort<MockObjectType>({
        ascending: true,
      });
      const sorted = countingSort.sort(mockObjectToBeSorted, 'value');
      const result = [...sorted];

      const expected = [
        { name: 'apple', value: 3 },
        { name: 'date', value: 4 },
        { name: 'banana', value: 5 },
        { name: 'cherry', value: 8 },
      ];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by number', () => {
      const countingSort = new CountingSort<MockObjectType>({
        ascending: false,
      });
      const sorted = countingSort.sort(mockObjectToBeSorted, 'value');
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
      const countingSort = new CountingSort();
      const sorted = countingSort.sort([]);
      const result = [...sorted];
      expect(result).toEqual([]);
    });

    it('Should return empty array when sorting an empty object array', () => {
      const countingSort = new CountingSort<MockObjectType>();
      const sorted = countingSort.sort([], 'value');
      const result = [...sorted];
      expect(result).toEqual([]);
    });

    it('Should throw when a number is not an integer', () => {
      const countingSort = new CountingSort();
      const fn = () => countingSort.sort([1, 2.5, 3]);
      expect(fn).toThrow('CountingSort only supports integer numbers.');
    });

    it('Should throw when an object field is not an integer', () => {
      const countingSort = new CountingSort<MockObjectType>();
      const fn = () =>
        countingSort.sort(
          [
            { name: 'a', value: 1 },
            { name: 'b', value: 2.5 },
          ],
          'value',
        );
      expect(fn).toThrow('CountingSort only supports integer numbers.');
    });

    it('Should throw when the value range is too large', () => {
      const countingSort = new CountingSort();
      const fn = () => countingSort.sort([0, 2_000_000]);
      expect(fn).toThrow(/CountingSort range too large/);
    });

    it('Should correctly order multi-character strings that share a first letter', () => {
      const countingSort = new CountingSort();
      const sorted = countingSort.sort(['bob', 'bat', 'ant', 'ape']);
      const result = [...sorted];
      expect(result).toEqual(['ant', 'ape', 'bat', 'bob']);
    });

    it('Should correctly order multi-character strings sharing a first letter, descending', () => {
      const countingSort = new CountingSort({ ascending: false });
      const sorted = countingSort.sort(['bob', 'bat', 'ant', 'ape']);
      const result = [...sorted];
      expect(result).toEqual(['bob', 'bat', 'ape', 'ant']);
    });

    it('Should correctly order object fields with strings sharing a first letter', () => {
      const countingSort = new CountingSort<MockObjectType>();
      const sorted = countingSort.sort(
        [
          { name: 'bob', value: 1 },
          { name: 'bat', value: 2 },
          { name: 'ant', value: 3 },
        ],
        'name',
      );
      const result = [...sorted];
      expect(result).toEqual([
        { name: 'ant', value: 3 },
        { name: 'bat', value: 2 },
        { name: 'bob', value: 1 },
      ]);
    });
  });
});
