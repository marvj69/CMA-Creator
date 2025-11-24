import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { MarketTrend } from '../types';

interface Props {
  data: MarketTrend[];
}

const MarketChart: React.FC<Props> = ({ data }) => {
  return (
    <div className="h-[250px] w-full">
       <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{
            top: 10,
            right: 0,
            left: -20,
            bottom: 0,
          }}
        >
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#1e293b" stopOpacity={0.1}/>
              <stop offset="95%" stopColor="#1e293b" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis 
            dataKey="month" 
            axisLine={false} 
            tickLine={false} 
            tick={{fontSize: 11, fill: '#94a3b8', fontWeight: 500}} 
            dy={10}
            interval="preserveStartEnd"
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{fontSize: 11, fill: '#94a3b8'}} 
            tickFormatter={(value) => `$${value/1000}k`}
          />
          <Tooltip 
            cursor={{ stroke: '#cbd5e1', strokeDasharray: '4 4' }}
            contentStyle={{ 
                borderRadius: '12px', 
                border: '1px solid #e2e8f0', 
                boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                padding: '12px',
                fontFamily: 'Inter, sans-serif'
            }}
            formatter={(value: number) => [`$${value.toLocaleString()}`, 'Avg Price']}
            labelStyle={{ color: '#64748b', fontSize: '12px', marginBottom: '4px' }}
            itemStyle={{ color: '#0f172a', fontWeight: 'bold', fontSize: '14px' }}
          />
          <Area 
            type="monotone" 
            dataKey="averagePrice" 
            stroke="#0f172a" 
            strokeWidth={2}
            fillOpacity={1} 
            fill="url(#colorPrice)" 
            animationDuration={1500}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MarketChart;