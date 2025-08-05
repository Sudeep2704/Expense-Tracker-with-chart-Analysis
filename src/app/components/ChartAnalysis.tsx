'use client';

import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import { Transaction } from '../types/Transaction';

const COLORS = ['#00C49F', '#FF5C58'];

export default function ChartAnalysis({ transactions }: { transactions: Transaction[] }) {
  const income = transactions
    .filter((tx) => tx.amount > 0)
    .reduce((acc, tx) => acc + tx.amount, 0);

  const expense = transactions
    .filter((tx) => tx.amount < 0)
    .reduce((acc, tx) => acc + tx.amount, 0);

  const data = [
    { name: 'Income', value: income },
    { name: 'Expenses', value: Math.abs(expense) },
  ];

  return (
    <div className="w-full max-w-xl mx-auto mt-8 bg-white p-6 rounded shadow">
      <h3 className="text-xl font-bold text-center text-black mb-4">Income vs Expense Analysis</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
            label
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
