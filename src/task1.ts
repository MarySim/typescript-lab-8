export function formatInput(value: number): string;
export function formatInput(value: string): string;
export function formatInput(value: Date): string;
export function formatInput(value: number | string | Date): string {
  if (value instanceof Date) return value.toISOString();

  switch (typeof value) {
    case 'number':
      return value.toFixed(2);
    case 'string':
      return value.trim();
    default: {
      const unhandled: never = value;
      throw new TypeError('Неподдерживаемое значение: ' + String(unhandled));
    }
  }
}

console.log(formatInput(12.345));
console.log(formatInput('  TypeScript  '));
console.log(formatInput(new Date('2025-03-08T12:00:00Z')));
