'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Line, LineChart } from 'recharts';

const data = [
  { month: 'Mar', value: 0.8, target: 90 },
  { month: 'Apr', value: 1.2, target: 95 },
  { month: 'May', value: 1.8, target: 105 },
  { month: 'Jun', value: 2.4, target: 120 }
];

export default function SIPBusinessChart() {
  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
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
          <YAxis yAxisId="left" />
          <YAxis yAxisId="right" orientation="right" />
          <Tooltip />
          <Legend />
          <Bar yAxisId="left" dataKey="value" fill="#3b82f6" name="SIP Value (Cr)" />
          <Line 
            yAxisId="right" 
            type="monotone" 
            dataKey="target" 
            stroke="#ef4444" 
            name="Target" 
            strokeWidth={2}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}