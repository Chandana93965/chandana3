import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full py-6 text-center border-t border-gray-100 bg-slate-900/75/50 backdrop-blur-sm px-4 sm:px-6 lg:px-8 mt-auto">
      <div className="flex flex-col md:flex-row items-center justify-between text-sm text-slate-400">
        <p>&copy; {new Date().getFullYear()} AdminX Dashboard. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-violet-600 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-violet-600 transition-colors">Terms of Service</a>
          <span>v1.0.0</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
