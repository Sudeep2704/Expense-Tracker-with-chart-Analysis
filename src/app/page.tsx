'use client';

import { useState, useEffect } from 'react';
import { Transaction } from './types/Transaction';
import Balance from './components/Balance';
import IncomeExpenses from './components/IncomeExpense';
import TransactionList from './components/TransactionList';
import AddTransaction from './components/AddTransaction';
import Savings from './components/Savings';
import ChartAnalysis from './components/ChartAnalysis';

export default function Home() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('transactions');
    if (stored) setTransactions(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (tx: Transaction) => {
    setTransactions([tx, ...transactions]);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(transactions.filter((tx) => tx.id !== id));
  };

  return (
    <main className="max-w-xl mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-4">Expense Tracker</h1>
      <Balance transactions={transactions} />
      <IncomeExpenses transactions={transactions} />
      <Savings transactions={transactions} />
      <ChartAnalysis transactions={transactions}/>
      <TransactionList transactions={transactions} onDelete={deleteTransaction} />
      <AddTransaction onAdd={addTransaction} />
    </main>
  );
}
