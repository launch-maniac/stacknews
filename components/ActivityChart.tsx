import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { FeedConfig } from '../types';

interface ActivityChartProps {
  data: { name: string; count: number; color: string }[];
}

const ActivityChart: React.FC<ActivityChartProps> = ({ data }) => {
  return (
    <div className="w-full h-full p-2">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis 
            dataKey="name" 
            tick={{ fill: '#67e8f9', fontSize: 10, fontFamily: 'monospace' }} 
            axisLine={{ stroke: '#155e75' }}
            tickLine={false}
          />
          <YAxis 
            tick={{ fill: '#67e8f9', fontSize: 10, fontFamily: 'monospace' }} 
            axisLine={{ stroke: '#155e75' }}
            tickLine={{ stroke: '#155e75' }}
          />
          <Tooltip 
            cursor={{fill: 'rgba(6, 182, 212, 0.1)'}}
            contentStyle={{ backgroundColor: '#000', border: '1px solid #06b6d4', color: '#22d3ee', fontFamily: 'monospace' }}
            itemStyle={{ color: '#22d3ee' }}
          />
          <Bar dataKey="count" fill="#22d3ee" radius={[2, 2, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ActivityChart;
