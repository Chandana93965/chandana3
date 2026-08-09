import React from 'react';

const ChartCard = ({ title, subtitle, children }) => {
  return (
    <div className="p-6 bg-slate-900/75 border border-gray-100 rounded-2xl shadow-soft h-full flex flex-col">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-slate-100">{title}</h3>
        {subtitle && <p className="text-sm text-slate-400 mt-1">{subtitle}</p>}
      </div>
      <div className="flex-1 w-full relative min-h-[300px]">
        {children}
      </div>
    </div>
  );
};

export default ChartCard;
