export type Invoice = { id: string; amount: number; status: 'paid' | 'free' };

export function sumByStatus(invoices: readonly Invoice[]): { paid: number; free: number } {
  return invoices.reduce((sums, { amount, status }) => {
    sums[status] += amount;
    return sums;
  }, { paid: 0, free: 0 });
}

const invoices: readonly Invoice[] = [
  { id: 'a', amount: 120, status: 'paid' },
  { id: 'b', amount: 35, status: 'free' },
  { id: 'c', amount: 80, status: 'paid' },
  { id: 'd', amount: 15, status: 'free' },
];

console.log(sumByStatus(invoices));
console.log(sumByStatus([]));
