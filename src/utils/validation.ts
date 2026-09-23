export function validateArray<T>(input: T[], field?: keyof T): T[] {
  if (!Array.isArray(input)) {
    throw new TypeError('Input must be an array.');
  }

  if (!field) {
    return input.slice();
  }

  if (input.length === 0) {
    return [];
  }

  if (typeof field !== 'string') {
    throw new Error('Field must be a string.');
  }

  if (
    field &&
    !input.every((item) => item && typeof item === 'object' && field in item)
  ) {
    throw new Error(
      `Field "${field}" does not exist in all objects of the array.`,
    );
  }

  return input.slice();
}
