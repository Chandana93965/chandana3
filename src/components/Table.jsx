import React from 'react';

const Table = ({ headers, data }) => {
  return (
    <div className="bg-slate-900/75 border border-gray-100 rounded-2xl shadow-soft overflow-hidden">
      <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-slate-900/75">
        <h3 className="text-lg font-bold text-slate-100">Recent Orders</h3>
        <button className="text-sm font-medium text-violet-600 hover:text-violet-700 transition-colors">
          View All
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-slate-400">
          <thead className="text-xs text-gray-400 uppercase bg-slate-900/70">
            <tr>
              {headers.map((header, idx) => (
                <th key={idx} scope="col" className="px-6 py-4 font-medium tracking-wider">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr 
                key={idx} 
                className="bg-slate-900/75 border-b border-gray-50 hover:bg-slate-900/60/80 transition-colors duration-150"
              >
                <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                  {row.id}
                </td>
                <td className="px-6 py-4 flex items-center gap-3">
                  <img src={row.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
                  <span className="font-medium text-slate-200">{row.customer}</span>
                </td>
                <td className="px-6 py-4 text-slate-300">
                  {row.product}
                </td>
                <td className="px-6 py-4 text-slate-400">
                  {row.date}
                </td>
                <td className="px-6 py-4 font-medium text-slate-200">
                  {row.amount}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                    row.status === 'Completed' ? 'bg-green-100 text-green-700' :
                    row.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                    row.status === 'Processing' ? 'bg-blue-100 text-blue-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Static Pagination */}
      <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between bg-slate-900/75">
        <span className="text-sm text-slate-400">
          Showing <span className="font-medium text-slate-200">1</span> to <span className="font-medium text-slate-200">5</span> of <span className="font-medium text-slate-200">24</span> results
        </span>
        <div className="flex gap-1">
          <button className="px-3 py-1 border border-gray-200 rounded-lg text-sm font-medium text-slate-400 hover:bg-slate-900/60 disabled:opacity-50">
            Previous
          </button>
          <button className="px-3 py-1 border border-gray-200 rounded-lg text-sm font-medium text-slate-400 hover:bg-slate-900/60">
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Table;
