import React from 'react';
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi';

const DashboardCard = ({ title, value, icon: Icon, trend, trendValue, colorClass }) => {
  const isPositive = trend === 'up';

  return (
    <div className="p-6 bg-slate-900/75 border border-gray-100 rounded-2xl shadow-soft hover:-translate-y-1 transition-transform duration-300">
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <p className="text-sm font-medium text-slate-400 mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-slate-100">{value}</h3>
        </div>
        <div className={`p-3 rounded-xl ${colorClass}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
      
      <div className="flex items-center mt-4">
        <span className={`flex items-center text-sm font-medium ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
          {isPositive ? <FiTrendingUp className="mr-1" /> : <FiTrendingDown className="mr-1" />}
          {trendValue}
        </span>
        <span className="ml-2 text-sm text-gray-400">vs last month</span>
      </div>
    </div>
  );
};

export default DashboardCard;
