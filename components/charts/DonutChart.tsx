
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface DonutChartProps {
  data: {
    total: number;
    unit?: string;
    series: { name: string; value: number; color: string }[];
  };
}

const DonutChart: React.FC<DonutChartProps> = ({ data }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-2">
      <div className="relative w-full h-48">
        <ResponsiveContainer width="100%" height="100%">
            <PieChart>
            <Pie
                data={data.series}
                cx="50%"
                cy="50%"
                innerRadius="60%"
                outerRadius="80%"
                fill="#8884d8"
                paddingAngle={2}
                dataKey="value"
                nameKey="name"
            >
                {data.series.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
            </Pie>
            <Tooltip formatter={(value, name) => [`${value}`, `${name}`]} />
            </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
                <div className="text-5xl font-bold text-brand-dark-gray">{data.total}{data.unit === '%' && <span className="text-4xl">%</span>}</div>
                <div className="text-base text-gray-500">{data.unit && data.unit !== '%' ? data.unit : 'Total'}</div>
            </div>
        </div>
      </div>
       <div className="w-full mt-4">
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
          {data.series.map((entry, index) => (
            <div key={`legend-${index}`} className="flex items-center text-sm">
              <span className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: entry.color }}></span>
              <span className="font-medium text-gray-700">{entry.name}</span>
              <span className="text-gray-500 ml-1.5">({entry.value})</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DonutChart;
