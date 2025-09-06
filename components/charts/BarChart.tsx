
import React from 'react';
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface BarChartProps {
  data: {
    total: number;
    unit: string;
    series: { name: string; value: number; color: string }[];
  };
}

const BarChart: React.FC<BarChartProps> = ({ data }) => {
  return (
    <div className="w-full h-full flex flex-col p-4">
        <div>
            <span className="text-5xl font-bold text-brand-dark-gray">{data.total}</span>
            <span className="ml-2 text-base text-gray-500">{data.unit}</span>
        </div>
        <div className="flex-grow w-full h-40 mt-4">
            <ResponsiveContainer width="100%" height="100%">
                <RechartsBarChart data={data.series} layout="vertical" margin={{ top: 0, right: 30, left: 20, bottom: 0 }}>
                    <XAxis type="number" hide />
                    <YAxis 
                      type="category" 
                      dataKey="name" 
                      width={70}
                      tick={{ fontSize: 13, fill: '#4b5563' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip 
                        cursor={{ fill: 'rgba(243, 244, 246, 0.5)' }}
                        formatter={(value: number) => [`${value.toLocaleString()}`, null]}
                        labelStyle={{ color: '#111827', fontWeight: 'bold' }}
                        itemStyle={{ color: '#374151' }}
                        contentStyle={{
                            borderRadius: '0.5rem',
                            border: '1px solid #e5e7eb',
                            boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.05)',
                        }}
                    />
                    <Bar dataKey="value" barSize={15} radius={[0, 8, 8, 0]}>
                         {data.series.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Bar>
                </RechartsBarChart>
            </ResponsiveContainer>
        </div>
    </div>
  );
};

export default BarChart;
