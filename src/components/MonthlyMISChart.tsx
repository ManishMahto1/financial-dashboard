'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { month: 'Jan', purchases: 0.4, redemptions: -0.2, net: 0.2 },
  { month: 'Feb', purchases: 0.3, redemptions: -0.1, net: 0.2 },
  { month: 'Mar', purchases: 0.5, redemptions: -0.3, net: 0.2 },
  { month: 'Apr', purchases: 0.6, redemptions: -0.2, net: 0.4 },
  { month: 'May', purchases: 0.7, redemptions: -0.1, net: 0.6 },
  { month: 'Jun', purchases: 0.8, redemptions: -0.2, net: 0.6 }
];

export default function MonthlyMISChart() {
  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="purchases" 
            stroke="#10b981" 
            strokeWidth={2}
            name="Purchases (Cr)"
          />
          <Line 
            type="monotone" 
            dataKey="redemptions" 
            stroke="#ef4444" 
            strokeWidth={2}
            name="Redemptions (Cr)"
          />
          <Line 
            type="monotone" 
            dataKey="net" 
            stroke="#3b82f6" 
            strokeWidth={2}
            name="Net (Cr)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}