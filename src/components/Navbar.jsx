import React from 'react';
import { FiMenu, FiSearch, FiBell, FiMessageSquare } from 'react-icons/fi';

const Navbar = ({ toggleSidebar }) => {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-20 px-4 bg-slate-900/80 backdrop-blur-md border-b border-gray-100 sm:px-6 lg:px-8 shadow-sm">
      <div className="flex items-center">
        <button 
          className="p-2 mr-4 text-gray-400 bg-slate-900/60 rounded-lg lg:hidden hover:text-slate-300 hover:bg-slate-800/80 focus:outline-none transition-colors"
          onClick={toggleSidebar}
        >
          <FiMenu size={20} />
        </button>

        <h1 className="text-2xl font-semibold text-slate-100 hidden sm:block">Dashboard</h1>
      </div>

      <div className="flex items-center gap-4 sm:gap-6">
        {/* Search Bar */}
        <div className="relative hidden md:block">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3">
            <FiSearch className="w-5 h-5 text-gray-400" />
          </span>
          <input 
            type="text" 
            className="w-full py-2 pl-10 pr-4 text-sm text-slate-200 bg-slate-900/60 border border-transparent rounded-xl focus:bg-slate-900/75 focus:border-primary-300 focus:ring-4 focus:ring-primary-50 focus:outline-none transition-all w-64 lg:w-80" 
            placeholder="Search anywhere..." 
          />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button className="relative p-2 text-gray-400 bg-slate-900/60 rounded-full hover:text-slate-300 hover:bg-slate-800/80 transition-colors">
            <FiMessageSquare size={20} />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></span>
          </button>
          <button className="relative p-2 text-gray-400 bg-slate-900/60 rounded-full hover:text-slate-300 hover:bg-slate-800/80 transition-colors">
            <FiBell size={20} />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
          </button>
        </div>

        <div className="w-px h-8 bg-gray-200 hidden sm:block"></div>

        {/* User Profile */}
        <div className="flex items-center gap-3 cursor-pointer p-1 pr-3 rounded-full hover:bg-slate-900/60 transition-colors">
          <img 
            className="object-cover w-10 h-10 rounded-full shadow-sm" 
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" 
            alt="User avatar" 
          />
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-slate-200">John Doe</p>
            <p className="text-xs text-slate-400">Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
