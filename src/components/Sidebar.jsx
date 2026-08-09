import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FiHome, 
  FiPieChart, 
  FiUsers, 
  FiShoppingCart, 
  FiBox, 
  FiMessageSquare, 
  FiSettings, 
  FiUser, 
  FiLogOut,
  FiX
} from 'react-icons/fi';

const navItems = [
  { name: 'Dashboard', path: '/dashboard', icon: FiHome },
  { name: 'Analytics', path: '/analytics', icon: FiPieChart },
  { name: 'Users', path: '/users', icon: FiUsers },
  { name: 'Orders', path: '/orders', icon: FiShoppingCart },
  { name: 'Products', path: '/products', icon: FiBox },
  { name: 'Messages', path: '/messages', icon: FiMessageSquare },
];

const bottomNavItems = [
  { name: 'Settings', path: '/settings', icon: FiSettings },
  { name: 'Profile', path: '/profile', icon: FiUser },
  { name: 'Logout', path: '/login', icon: FiLogOut },
];

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  return (
    <>
      {/* Mobile sidebar backdrop */}
      <div 
        className={`fixed inset-0 z-40 bg-gray-900 bg-opacity-50 transition-opacity lg:hidden ${sidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} 
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar component */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900/75 shadow-soft transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} flex flex-col`}>
        {/* Sidebar Header */}
        <div className="flex items-center justify-between h-20 px-6 border-b border-gray-100">
          <div className="flex items-center gap-2 text-violet-600">
            <div className="w-8 h-8 rounded-lg bg-violet-500 text-white flex items-center justify-center font-bold text-xl">A</div>
            <span className="text-xl font-bold text-slate-100">AdminX</span>
          </div>
          <button 
            className="lg:hidden text-gray-400 hover:text-slate-400 focus:outline-none" 
            onClick={() => setSidebarOpen(false)}
          >
            <FiX size={24} />
          </button>
        </div>

        {/* Sidebar Links */}
        <div className="flex flex-col flex-1 overflow-y-auto pt-6 pb-4">
          <nav className="flex-1 px-4 space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) => 
                  `flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group ${
                    isActive && item.path.startsWith('/') 
                      ? 'bg-violet-50 text-violet-600' 
                      : 'text-slate-400 hover:bg-slate-900/60 hover:text-violet-600'
                  }`
                }
              >
                <item.icon className="w-5 h-5 mr-3 transition-colors duration-200" />
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* Bottom Links */}
          <div className="px-4 mt-8 space-y-1">
            <div className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Preferences
            </div>
            {bottomNavItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) => 
                  `flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group ${
                    isActive && item.path.startsWith('/') 
                      ? 'bg-violet-50 text-violet-600' 
                      : 'text-slate-400 hover:bg-slate-900/60 hover:text-violet-600'
                  }`
                }
              >
                <item.icon className="w-5 h-5 mr-3 transition-colors duration-200" />
                {item.name}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
