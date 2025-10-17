import React from 'react';
import { Bar, BarChart, Pie, PieChart, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import Card from './ui/Card';
import type { ErpData } from '../hooks/useErpData';
import { Briefcase, Package, Users } from 'lucide-react';

const MetricCard: React.FC<{ icon: React.ElementType, title: string, value: string, color: string }> = ({ icon: Icon, title, value, color }) => (
  <Card className="flex items-center gap-4">
    <div className={`p-3 rounded-full ${color}`}>
      <Icon className="h-6 w-6 text-white" />
    </div>
    <div>
      <p className="text-text-secondary text-sm">{title}</p>
      <h3 className="text-2xl font-bold text-text-main">{value}</h3>
    </div>
  </Card>
);

const Dashboard: React.FC<ErpData> = ({ totalSales, inventoryCount, customerCount, salesChartData, productsChartData }) => {
  const PIE_COLORS = ['#6366f1', '#10b981', '#f43f5e'];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard icon={Briefcase} title="Total Sales" value={`₹${totalSales.toLocaleString()}`} color="bg-indigo-500" />
        <MetricCard icon={Package} title="Inventory Items" value={`${inventoryCount} Items`} color="bg-emerald-500" />
        <MetricCard icon={Users} title="Customers" value={customerCount.toString()} color="bg-rose-500" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <Card className="lg:col-span-3">
          <h4 className="text-lg font-semibold text-text-main mb-4">Sales Overview</h4>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesChartData}>
              <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${Number(value) / 1000}k`} />
              <Tooltip cursor={{fill: 'rgba(148, 163, 184, 0.1)'}} contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #334155' }} />
              <Bar dataKey="sales" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card className="lg:col-span-2">
          <h4 className="text-lg font-semibold text-text-main mb-4">Top Products</h4>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              {/* FIX: Cast `productsChartData` to `any[]` to resolve a type incompatibility with the recharts Pie component. */}
              <Pie data={productsChartData as any[]} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8">
                {productsChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#ecf1f8ff', border: '1px solid #dee1e5ff' }} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;