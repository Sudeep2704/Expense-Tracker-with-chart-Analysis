'use client';

import { useState } from 'react';
import { Transaction } from '../types/Transaction';

export default function AddTransaction({ onAdd }: { onAdd: (tx: Transaction) => void }) {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState<number>();
  const [type, setType] = useState<'income' | 'expense'>('expense'); // NEW

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text || !amount) return;

    const finalAmount = type === 'expense' ? -Math.abs(amount) : Math.abs(amount);

    onAdd({
      id: crypto.randomUUID(),
      text,
      amount: finalAmount,
      date: new Date().toISOString(),
    });

    setText('');
    setAmount(0);
    setType('expense');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white text-black p-4 shadow rounded">
      <h3 className="text-lg font-bold mb-2">Add New Transaction</h3>

      <select
        value={type}
        onChange={(e) => setType(e.target.value as 'income' | 'expense')}
        className="w-full mb-2 p-2 border rounded"
      >
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter description"
        className="w-full mb-2 p-2 border rounded"
        required
      />

      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(+e.target.value)}
        placeholder="Enter amount"
        className="w-full mb-2 p-2 border rounded"
        required
      />

      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded w-full">
        Add Transaction
      </button>
    </form>
  );
}
