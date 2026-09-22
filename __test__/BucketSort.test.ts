import { describe, expect, it } from 'vitest';
import BucketSort from '../src/sorts/BucketSort';

type MockObjectType = {
  name: string;
  value: number;
};

describe('Bucket Sort', () => {
  const mockObjectToBeSorted = [
    { name: 'banana', value: 5 },
    { name: 'apple', value: 3 },
    { name: 'cherry', value: 8 },
    { name: 'date', value: 4 },
  ];

  const arrayToBeSorted = [5, 3, 8, 4];
  const floatArray = [3.7, 1.2, 5.5, 2.1, 4.9];
  const stringArray = ['banana', 'cherry', 'apple', 'date'];
  const objectStringArray = [
    { name: 'and', status: 'a' },
    { name: 'or', status: 'b' },
  ];

  describe('Sort by default', () => {
    it('Should sort the array number', () => {
      const bucketSort = new BucketSort();
      const sorted = bucketSort.sort(arrayToBeSorted);
      const result = [...sorted];

      const expected = [3, 4, 5, 8];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by number', () => {
      const bucketSort = new BucketSort<MockObjectType>();
      const sorted = bucketSort.sort(mockObjectToBeSorted, 'value');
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
      const bucketSort = new BucketSort();

      const fn = () => {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        //@ts-expect-error
        bucketSort.sort(stringArray);
      };

      expect(fn).toThrow('BucketSort only supports arrays of numbers.');
    });

    it('Should not sort a string field and must throw error', () => {
      const bucketSort = new BucketSort<{ name: string; status: string }>();

      const fn = () => {
        bucketSort.sort(objectStringArray, 'status');
      };

      expect(fn).toThrow('BucketSort only supports number fields.');
    });
  });

  describe('Sort using constructor', () => {
    it('Should sort the array number ascending', () => {
      const bucketSort = new BucketSort({ ascending: true });
      const sorted = bucketSort.sort(arrayToBeSorted);
      const result = [...sorted];

      const expected = [3, 4, 5, 8];
      expect(result).toEqual(expected);
    });

    it('Should sort the array number descending', () => {
      const bucketSort = new BucketSort({ ascending: false });
      const sorted = bucketSort.sort(arrayToBeSorted);
      const result = [...sorted];

      const expected = [8, 5, 4, 3];
      expect(result).toEqual(expected);
    });

    it('Should sort an array of floats ascending', () => {
      const bucketSort = new BucketSort({ ascending: true });
      const sorted = bucketSort.sort([...floatArray]);
      const result = [...sorted];

      const expected = [1.2, 2.1, 3.7, 4.9, 5.5];
      expect(result).toEqual(expected);
    });

    it('Should sort an array of floats descending', () => {
      const bucketSort = new BucketSort({ ascending: false });
      const sorted = bucketSort.sort([...floatArray]);
      const result = [...sorted];

      const expected = [5.5, 4.9, 3.7, 2.1, 1.2];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by number ascending', () => {
      const bucketSort = new BucketSort<MockObjectType>({ ascending: true });
      const sorted = bucketSort.sort(mockObjectToBeSorted, 'value');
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
      const bucketSort = new BucketSort<MockObjectType>({ ascending: false });
      const sorted = bucketSort.sort(mockObjectToBeSorted, 'value');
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
      const bucketSort = new BucketSort();
      const sorted = bucketSort.sort([]);
      const result = [...sorted];
      expect(result).toEqual([]);
    });

    it('Should return empty array when sorting an empty object array', () => {
      const bucketSort = new BucketSort<MockObjectType>();
      const sorted = bucketSort.sort([], 'value');
      const result = [...sorted];
      expect(result).toEqual([]);
    });

    it('Should sort an array with a single element', () => {
      const bucketSort = new BucketSort();
      const sorted = bucketSort.sort([42]);
      const result = [...sorted];

      expect(result).toEqual([42]);
    });

    it('Should return the array unchanged when every element is equal', () => {
      const bucketSort = new BucketSort();
      const sorted = bucketSort.sort([7, 7, 7, 7]);
      const result = [...sorted];

      expect(result).toEqual([7, 7, 7, 7]);
    });

    it('Should return the array unchanged when every object field value is equal', () => {
      const bucketSort = new BucketSort<MockObjectType>();
      const sorted = bucketSort.sort(
        [
          { name: 'a', value: 2 },
          { name: 'b', value: 2 },
          { name: 'c', value: 2 },
        ],
        'value',
      );
      const result = [...sorted];

      expect(result).toEqual([
        { name: 'a', value: 2 },
        { name: 'b', value: 2 },
        { name: 'c', value: 2 },
      ]);
    });

    it('Should sort negative numbers mixed with positive floats ascending', () => {
      const bucketSort = new BucketSort();
      const sorted = bucketSort.sort([3.5, -1.2, 0, -5.5, 2.2]);
      const result = [...sorted];

      const expected = [-5.5, -1.2, 0, 2.2, 3.5];
      expect(result).toEqual(expected);
    });

    it('Should sort negative numbers mixed with positive floats descending', () => {
      const bucketSort = new BucketSort({ ascending: false });
      const sorted = bucketSort.sort([3.5, -1.2, 0, -5.5, 2.2]);
      const result = [...sorted];

      const expected = [3.5, 2.2, 0, -1.2, -5.5];
      expect(result).toEqual(expected);
    });

    it('Should keep the original relative order of tied elements when sorting ascending', () => {
      const bucketSort = new BucketSort<{ id: number; value: number }>({
        ascending: true,
      });
      const sorted = bucketSort.sort(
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
      const bucketSort = new BucketSort<{ id: number; value: number }>({
        ascending: false,
      });
      const sorted = bucketSort.sort(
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

    it('Should throw a predictable error when the array contains NaN', () => {
      const bucketSort = new BucketSort();
      const fn = () => bucketSort.sort([1, NaN, 3]);

      expect(fn).toThrow('BucketSort does not support NaN or Infinity values.');
    });

    it('Should throw a predictable error when the array contains Infinity', () => {
      const bucketSort = new BucketSort();
      const fn = () => bucketSort.sort([1, Infinity, 3]);

      expect(fn).toThrow('BucketSort does not support NaN or Infinity values.');
    });

    it('Should throw a predictable error when the array contains -Infinity', () => {
      const bucketSort = new BucketSort();
      const fn = () => bucketSort.sort([1, -Infinity, 3]);

      expect(fn).toThrow('BucketSort does not support NaN or Infinity values.');
    });

    it('Should throw a predictable error when an object field is NaN', () => {
      const bucketSort = new BucketSort<MockObjectType>();
      const fn = () =>
        bucketSort.sort(
          [
            { name: 'a', value: 1 },
            { name: 'b', value: NaN },
          ],
          'value',
        );

      expect(fn).toThrow('BucketSort does not support NaN or Infinity values.');
    });

    it('Should throw a predictable error when an object field is Infinity', () => {
      const bucketSort = new BucketSort<MockObjectType>();
      const fn = () =>
        bucketSort.sort(
          [
            { name: 'a', value: 1 },
            { name: 'b', value: Infinity },
          ],
          'value',
        );

      expect(fn).toThrow('BucketSort does not support NaN or Infinity values.');
    });

    it('Should sort a 2-element array containing only the min and max values', () => {
      const bucketSort = new BucketSort();
      const sorted = bucketSort.sort([100, -50]);
      const result = [...sorted];

      expect(result).toEqual([-50, 100]);
    });

    it('Should sort a 2-element array containing only the min and max values descending', () => {
      const bucketSort = new BucketSort({ ascending: false });
      const sorted = bucketSort.sort([-50, 100]);
      const result = [...sorted];

      expect(result).toEqual([100, -50]);
    });

    it('Should sort very small numbers close together without precision loss', () => {
      const bucketSort = new BucketSort();
      const sorted = bucketSort.sort([1.0000003, 1.0000001, 1.0000002]);
      const result = [...sorted];

      expect(result).toEqual([1.0000001, 1.0000002, 1.0000003]);
    });

    it('Should sort very small numbers close together descending', () => {
      const bucketSort = new BucketSort({ ascending: false });
      const sorted = bucketSort.sort([1.0000001, 1.0000003, 1.0000002]);
      const result = [...sorted];

      expect(result).toEqual([1.0000003, 1.0000002, 1.0000001]);
    });

    it('Should sort objects by a float field', () => {
      const bucketSort = new BucketSort<{ name: string; value: number }>();
      const sorted = bucketSort.sort(
        [
          { name: 'a', value: 3.7 },
          { name: 'b', value: -1.2 },
          { name: 'c', value: 0.5 },
        ],
        'value',
      );
      const result = [...sorted];

      expect(result).toEqual([
        { name: 'b', value: -1.2 },
        { name: 'c', value: 0.5 },
        { name: 'a', value: 3.7 },
      ]);
    });

    it('Should correctly sort a larger, non-uniformly distributed array', () => {
      const bucketSort = new BucketSort();
      const arr = [
        1.01, 1.02, 1.03, 1.05, 1.1, 1.15, 1.2, 1.25, 1.3, 1.35, 1.4, 1.45, 1.5,
        50, 100,
      ];
      const shuffled = [...arr].reverse();
      const sorted = bucketSort.sort(shuffled);
      const result = [...sorted];

      const expected = [...arr].sort((a, b) => a - b);
      expect(result).toEqual(expected);
    });
  });
});
