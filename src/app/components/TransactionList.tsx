import { Transaction } from '../types/Transaction';

export default function TransactionList({
  transactions,
  onDelete,
}: {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}) {
  return (
    <div className="mb-4">
      <h3 className="text-lg font-bold mb-2">History</h3>
      <ul className='text-black'>
        {transactions.map((tx) => (
          <li
            key={tx.id}
            className={`flex justify-between items-center mb-2 p-2 border-l-4 ${
              tx.amount < 0 ? 'border-red-500' : 'border-green-500'
            } bg-white rounded shadow`}
          >
            <span>{tx.text}</span>
            <div className="flex items-center gap-2">
              <span className="font-medium">
                {tx.amount > 0 ? '+' : ''}₹{tx.amount}
              </span>
              <button onClick={() => onDelete(tx.id)} className="text-red-500 font-bold">
                x
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
