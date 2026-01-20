import React from 'react';
import { TrendingUp, DollarSign, Users, Package } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useERP } from '../../context/ERPContext';
import { formatCurrency } from '../../lib/utils';
import ProcessMap from '../../components/ProcessMap';

const data = [
  { name: 'Jan', uv: 4000, pv: 2400, amt: 2400 },
  { name: 'Feb', uv: 3000, pv: 1398, amt: 2210 },
  { name: 'Mar', uv: 2000, pv: 9800, amt: 2290 },
  { name: 'Apr', uv: 2780, pv: 3908, amt: 2000 },
  { name: 'May', uv: 1890, pv: 4800, amt: 2181 },
  { name: 'Jun', uv: 2390, pv: 3800, amt: 2500 },
  { name: 'Jul', uv: 3490, pv: 4300, amt: 2100 },
];

const StatCard = ({ title, value, change, icon: Icon, color }) => (
  <div className="card">
    <div className="flex justify-between items-start mb-4">
      <div>
        <p className="text-sm text-secondary font-medium">{title}</p>
        <h3 className="text-2xl font-bold mt-1">{value}</h3>
      </div>
      <div className={`p-2 rounded-lg ${color}`}>
        <Icon size={20} className="text-white" />
      </div>
    </div>
    <div className="flex items-center gap-1 text-sm">
      <span className="text-emerald-500 font-medium flex items-center">
        <TrendingUp size={14} className="mr-1" /> {change}
      </span>
      <span className="text-secondary">vs last month</span>
    </div>
  </div>
);

const Dashboard = () => {
  const { state } = useERP();
  const { accounts, vendors } = state;

  // Helper to get balance by Account Type or specific ID
  const getBalance = (id) => accounts.find(a => a.id === id)?.balance || 0;

  const totalRevenue = getBalance('4000') + getBalance('4100'); // Sales + Service
  const totalExpenses = accounts.filter(a => a.type === 'Expense').reduce((sum, a) => sum + a.balance, 0);
  const netProfit = totalRevenue - totalExpenses;
  const inventoryValue = getBalance('1200');

  // Vendors count
  const vendorCount = vendors.length;

  return (
    <div className="animate-fade-in space-y-8">
      <div className="bg-gradient-to-r from-indigo-900 to-slate-900 p-8 rounded-2xl text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <h1 className="text-3xl font-bold mb-4">Welcome to Legacy ERP</h1>
          <p className="text-indigo-100 text-lg leading-relaxed mb-6">
            This is an interactive simulation tool designed for <b>college students</b> to master ERP accounting concepts.
            Experience the flow of data from operations to the General Ledger in a controlled, safe environment.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full border border-white/20 text-sm backdrop-blur-sm">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
            <span>Personal Project by <b>Chris Cedillo</b></span>
          </div>
        </div>
        {/* Decorative blur */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Revenue"
          value={formatCurrency(totalRevenue)}
          change="+0.0%"
          icon={DollarSign}
          color="bg-indigo-500"
        />
        <StatCard
          title="Active Vendors"
          value={vendorCount}
          change="+0"
          icon={Users}
          color="bg-emerald-500"
        />
        <StatCard
          title="Inventory Assets"
          value={formatCurrency(inventoryValue)}
          change="+0.0%"
          icon={Package}
          color="bg-amber-500"
        />
        <StatCard
          title="Net Profit"
          value={formatCurrency(netProfit)}
          change={(netProfit > 0 ? '+' : '') + "0.0%"}
          icon={TrendingUp}
          color="bg-blue-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card p-6">
          <h3 className="text-lg font-bold mb-6">Revenue Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                <Tooltip />
                <Area type="monotone" dataKey="uv" stroke="#8884d8" fillOpacity={1} fill="url(#colorUv)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-1">
          <ProcessMap />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
