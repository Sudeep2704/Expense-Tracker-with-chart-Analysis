import { Transaction } from '../types/Transaction';

export default function Balance({ transactions }: { transactions: Transaction[] }) {
  const total = transactions.reduce((acc, tx) => acc + tx.amount, 0);
  return (
    <div className="text-center mb-4">
      <h4 className="text-gray-500">Your Balance</h4>
      <h1 className="text-2xl font-semibold">₹{total.toFixed(2)}</h1>
    </div>
  );
}
