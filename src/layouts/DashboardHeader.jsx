import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/auth-context.jsx';

const DashboardHeader = () => {
  const { user, logout } = useAuth();

  let dashboardPath = '/student-dashboard';
  if (user?.roles?.includes('ADMIN')) {
    dashboardPath = '/admin-dashboard';
  } else if (user?.roles?.includes('INSTRUCTOR')) {
    dashboardPath = '/instructor-dashboard';
  }

  return (
    <header className="bg-indigo-700 text-white shadow-md">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to={dashboardPath} className="text-2xl font-bold">
              CertifyMe
            </Link>
          </div>

          {/* Welcome Message & Links */}
          <div className="flex items-center space-x-6">
            <span className="hidden sm:inline text-sm text-indigo-100">
              Welcome, {user?.email}
            </span>
            
            <NavLink 
              to={dashboardPath} 
              className={({ isActive }) => 
                isActive 
                  ? "bg-indigo-800 px-3 py-2 rounded-md text-sm font-medium" 
                  : "hover:bg-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              }
            >
              Dashboard
            </NavLink>

            <button
              onClick={logout}
              className="bg-indigo-500 hover:bg-indigo-400 text-white font-medium py-2 px-4 rounded-md transition-colors shadow-sm"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default DashboardHeader;

