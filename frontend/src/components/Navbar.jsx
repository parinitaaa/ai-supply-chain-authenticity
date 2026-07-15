import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiBox, FiTruck, FiSearch, FiHome } from 'react-icons/fi';

const Navbar = () => {
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/', icon: <FiHome className="w-5 h-5" /> },
    { name: 'Manufacturer', path: '/manufacturer', icon: <FiBox className="w-5 h-5" /> },
    { name: 'Distributor', path: '/distributor', icon: <FiTruck className="w-5 h-5" /> },
    { name: 'Verify', path: '/verify', icon: <FiSearch className="w-5 h-5" /> },
  ];

  return (
    <nav className="glass sticky top-0 z-50 shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                AI
              </div>
              <span className="font-bold text-xl text-gray-900 tracking-tight">Authenticity</span>
            </Link>
          </div>
          
          <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`inline-flex items-center gap-2 px-1 pt-1 border-b-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                  }`}
                >
                  {link.icon}
                  {link.name}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
      
      {/* Mobile navigation (simplified) */}
      <div className="sm:hidden border-t border-gray-200 bg-white">
        <div className="flex justify-around py-3">
           {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`flex flex-col items-center p-2 rounded-lg ${
                    isActive ? 'text-blue-600 bg-blue-50' : 'text-gray-500'
                  }`}
                >
                  {link.icon}
                  <span className="text-xs mt-1 font-medium">{link.name}</span>
                </Link>
              );
            })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
