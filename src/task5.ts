export function applyPipeline<A, B>(value: A, first: (input: A) => B): B;
export function applyPipeline<A, B, C>(value: A, first: (input: A) => B, second: (input: B) => C): C;
export function applyPipeline<A, B, C, D>(
  value: A,
  first: (input: A) => B,
  second: (input: B) => C,
  third: (input: C) => D,
): D;
export function applyPipeline(
  value: unknown,
  ...steps: Array<(input: never) => unknown>
): unknown {
  // Перегрузки связывают вход каждого шага с результатом предыдущего.
  return steps.reduce<unknown>((result, step) => step(result as never), value);
}

const double = (value: number) => value * 2;
const toText = (value: number) => String(value);
const label = (value: string) => 'Итог: ' + value;

console.log(applyPipeline(5, double));
console.log(applyPipeline(5, double, toText), '(строка)');
console.log(applyPipeline(5, double, toText, label));

// applyPipeline(5, double, label);
// double возвращает число, а label принимает строку.
