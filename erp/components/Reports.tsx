import React from 'react';
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import Card from './ui/Card';
import type { ErpData } from '../hooks/useErpData';

const Reports: React.FC<ErpData> = ({ reportsChartData }) => {
  return (
    <Card>
      <h4 className="text-lg font-semibold text-text-main mb-4">Quarterly Revenue</h4>
      <div style={{ width: '100%', height: 400 }}>
        <ResponsiveContainer>
          <LineChart data={reportsChartData}>
            <XAxis dataKey="quarter" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" tickFormatter={(value) => `₹${Number(value) / 1000}k`} />
            <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #334155' }} />
            <Legend />
            <Line type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2} activeDot={{ r: 8 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default Reports;