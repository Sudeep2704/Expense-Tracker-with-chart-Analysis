import { Transaction } from '../types/Transaction';

export default function Savings({ transactions }: { transactions: Transaction[] }) {
  const income = transactions
    .filter((tx) => tx.amount > 0)
    .reduce((acc, tx) => acc + tx.amount, 0);

  const expense = transactions
    .filter((tx) => tx.amount < 0)
    .reduce((acc, tx) => acc + tx.amount, 0);

  const savings = income + expense; // since expense is negative

  return (
    <div
      className={`text-center p-4 rounded shadow mb-4 ${
        savings >= 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
      }`}
    >
      <h4 className="text-lg font-semibold">Your Savings</h4>
      <p className="text-2xl font-bold">₹{savings.toFixed(2)}</p>
    </div>
  );
}
