import React from 'react';
import { FiUsers, FiDollarSign, FiShoppingCart, FiTrendingUp, FiActivity, FiArrowUpRight, FiArrowDownRight } from 'react-icons/fi';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell
} from 'recharts';
import DashboardCard from '../components/DashboardCard';
import ChartCard from '../components/ChartCard';
import Table from '../components/Table';

const revenueData = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 2000 },
  { name: 'Apr', value: 2780 },
  { name: 'May', value: 1890 },
  { name: 'Jun', value: 2390 },
  { name: 'Jul', value: 3490 },
];

const activityData = [
  { name: 'Mon', active: 400, new: 240 },
  { name: 'Tue', active: 300, new: 139 },
  { name: 'Wed', active: 200, new: 980 },
  { name: 'Thu', active: 278, new: 390 },
  { name: 'Fri', active: 189, new: 480 },
  { name: 'Sat', active: 239, new: 380 },
  { name: 'Sun', active: 349, new: 430 },
];

const trafficData = [
  { name: 'Direct', value: 400 },
  { name: 'Social', value: 300 },
  { name: 'Referral', value: 300 },
  { name: 'Organic', value: 200 },
];

const COLORS = ['#047857', '#0f766e', '#d97706', '#7c3aed'];

const recentOrders = [
  { id: '#ORD-001', customer: 'Emma Watson', avatar: 'https://i.pravatar.cc/150?u=1', product: 'MacBook Pro 16"', date: 'Oct 24, 2023', amount: '$2,399.00', status: 'Completed' },
  { id: '#ORD-002', customer: 'James Smith', avatar: 'https://i.pravatar.cc/150?u=2', product: 'iPhone 15 Pro', date: 'Oct 24, 2023', amount: '$999.00', status: 'Processing' },
  { id: '#ORD-003', customer: 'Sophia Lee', avatar: 'https://i.pravatar.cc/150?u=3', product: 'AirPods Pro', date: 'Oct 23, 2023', amount: '$249.00', status: 'Completed' },
  { id: '#ORD-004', customer: 'Oliver Twist', avatar: 'https://i.pravatar.cc/150?u=4', product: 'iPad Air', date: 'Oct 22, 2023', amount: '$599.00', status: 'Pending' },
  { id: '#ORD-005', customer: 'Isabella Chen', avatar: 'https://i.pravatar.cc/150?u=5', product: 'Magic Keyboard', date: 'Oct 21, 2023', amount: '$299.00', status: 'Failed' },
];

const Dashboard = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-100">Dashboard Overview</h2>
          <p className="text-sm text-slate-400 mt-1">Welcome back, here's what's happening today.</p>
        </div>
        <button className="px-4 py-2 bg-violet-600 text-white rounded-xl font-medium shadow-md shadow-violet-500/20 hover:bg-violet-700 hover:shadow-lg hover:shadow-violet-500/30 transition-all duration-200 flex items-center gap-2">
          <FiActivity />
          Generate Report
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <DashboardCard 
          title="Total Users" 
          value="24,593" 
          icon={FiUsers} 
          trend="up" 
          trendValue="12.5%" 
          colorClass="bg-emerald-50 text-emerald-700" 
        />
        <DashboardCard 
          title="Total Revenue" 
          value="$45,231.89" 
          icon={FiDollarSign} 
          trend="up" 
          trendValue="8.2%" 
          colorClass="bg-teal-50 text-teal-700" 
        />
        <DashboardCard 
          title="Active Orders" 
          value="1,249" 
          icon={FiShoppingCart} 
          trend="down" 
          trendValue="2.4%" 
          colorClass="bg-amber-50 text-amber-700" 
        />
        <DashboardCard 
          title="Growth Rate" 
          value="+24.5%" 
          icon={FiTrendingUp} 
          trend="up" 
          trendValue="4.1%" 
          colorClass="bg-violet-50 text-violet-700" 
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 h-[400px]">
          <ChartCard title="Revenue Overview" subtitle="Monthly revenue for the current year">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#059669" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#059669" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dx={-10} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px -2px rgba(0,0,0,0.1)' }}
                  cursor={{ stroke: '#e5e7eb', strokeWidth: 1, strokeDasharray: '4 4' }}
                />
                <Area type="monotone" dataKey="value" stroke="#059669" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
        <div className="h-[400px]">
          <ChartCard title="Traffic Sources" subtitle="Where your users are coming from">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={trafficData}
                  cx="50%"
                  cy="45%"
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {trafficData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px -2px rgba(0,0,0,0.1)' }}
                  itemStyle={{ color: '#374151' }}
                />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Custom Legend */}
            <div className="flex flex-wrap justify-center gap-4 mt-2">
              {trafficData.map((entry, index) => (
                <div key={index} className="flex items-center text-xs text-slate-400">
                  <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                  {entry.name}
                </div>
              ))}
            </div>
          </ChartCard>
        </div>
      </div>

      {/* Tables and Activity Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Table 
            headers={['Order ID', 'Customer', 'Product', 'Date', 'Amount', 'Status']}
            data={recentOrders}
          />
        </div>
        
        {/* Recent Activity Panel */}
        <div className="bg-slate-900/75 border border-gray-100 rounded-2xl shadow-soft p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-100">Recent Activity</h3>
            <button className="text-sm text-violet-600 hover:text-violet-700 font-medium">View All</button>
          </div>
          
          <div className="space-y-6">
            {[
              { title: 'New order received', time: '5 min ago', desc: 'Order #ORD-001 by Emma Watson', icon: FiShoppingCart, color: 'bg-emerald-100 text-emerald-700' },
              { title: 'Payment processed', time: '1 hour ago', desc: 'Payment of $999.00 from James Smith', icon: FiDollarSign, color: 'bg-teal-100 text-teal-700' },
              { title: 'New user registered', time: '3 hours ago', desc: 'Sophia Lee created an account', icon: FiUsers, color: 'bg-violet-100 text-violet-700' },
              { title: 'System update', time: 'Yesterday', desc: 'Server maintenance completed successfully', icon: FiActivity, color: 'bg-slate-800/80 text-slate-300' },
            ].map((activity, idx) => (
              <div key={idx} className="flex gap-4 relative">
                {/* Timeline line */}
                {idx !== 3 && <div className="absolute left-5 top-10 bottom-[-24px] w-0.5 bg-slate-800/80"></div>}
                
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${activity.color}`}>
                  <activity.icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-0.5">
                    <h4 className="text-sm font-semibold text-slate-100">{activity.title}</h4>
                    <span className="text-xs text-gray-400 whitespace-nowrap ml-4">{activity.time}</span>
                  </div>
                  <p className="text-sm text-slate-400">{activity.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
