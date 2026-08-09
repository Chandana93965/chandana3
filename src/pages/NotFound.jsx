import React from 'react';
import { Link } from 'react-router-dom';
import { FiAlertTriangle, FiHome } from 'react-icons/fi';

const NotFound = () => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4 animate-fade-in">
      <div className="w-24 h-24 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-8 shadow-sm">
        <FiAlertTriangle className="w-12 h-12" />
      </div>
      <h1 className="text-6xl font-bold text-gray-900 mb-4 tracking-tight">404</h1>
      <h2 className="text-2xl font-semibold text-slate-100 mb-2">Page Not Found</h2>
      <p className="text-slate-400 max-w-md mb-8">
        Oops! The page you are looking for doesn't exist, has been removed, or is temporarily unavailable.
      </p>
      <Link 
        to="/dashboard" 
        className="inline-flex items-center gap-2 px-6 py-3 bg-violet-600 text-white font-medium rounded-xl shadow-md shadow-violet-500/20 hover:bg-violet-700 hover:-translate-y-1 transition-all duration-300"
      >
        <FiHome />
        Back to Dashboard
      </Link>
    </div>
  );
};

export default NotFound;
