import { Transaction } from '../types/Transaction';

export default function IncomeExpenses({ transactions }: { transactions: Transaction[] }) {
  const income = transactions.filter(tx => tx.amount > 0).reduce((acc, tx) => acc + tx.amount, 0);
  const expense = transactions.filter(tx => tx.amount < 0).reduce((acc, tx) => acc + tx.amount, 0);

  return (
    <div className="flex justify-between bg-white p-4 shadow mb-4 rounded">
      <div>
        <h4 className="text-green-600">Income</h4>
        <p className="text-green-700 font-semibold">₹{income.toFixed(2)}</p>
      </div>
      <div>
        <h4 className="text-red-600">Expense</h4>
        <p className="text-red-700 font-semibold">₹{Math.abs(expense).toFixed(2)}</p>
      </div>
    </div>
  );
}
