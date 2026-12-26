export function chunkArray<T>(items: readonly T[], chunkSize: number): T[][] {
  if (!Number.isInteger(chunkSize) || chunkSize <= 0) {
    throw new RangeError('Размер блока должен быть положительным целым числом.');
  }

  const chunks: T[][] = [];
  for (let index = 0; index < items.length; index += chunkSize) {
    chunks.push(items.slice(index, index + chunkSize));
  }
  return chunks;
}

console.log(chunkArray([1, 2, 3, 4, 5], 2));
console.log(chunkArray(['a', 'b', 'c'], 2));
console.log(chunkArray([], 2));

for (const size of [0, -1, 1.5, NaN, Infinity]) {
  try {
    chunkArray([1, 2], size);
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    console.log(size, error.name, error.message);
  }
}
