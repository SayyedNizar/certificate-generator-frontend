import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '/src/context/auth-context.jsx'; // Use absolute path

const Header = () => {
  const { isAuthenticated, logout, user } = useAuth(); 

  // Determine dashboard path based on role
  let dashboardPath = '/student-dashboard';
  if (user?.roles?.includes('ADMIN')) {
    dashboardPath = '/admin-dashboard';
  } else if (user?.roles?.includes('INSTRUCTOR')) {
    dashboardPath = '/instructor-dashboard';
  }

  // Styles for navigation links
  const activeLinkStyle = "text-sm font-semibold text-indigo-600";
  const inactiveLinkStyle = "text-sm font-semibold text-gray-700 hover:text-indigo-600 transition-colors";

  return (
    <header className="bg-white/95 backdrop-blur-sm shadow-sm sticky top-0 z-50">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-indigo-700 flex items-center">
          <svg className="h-8 w-8 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          CertifyMe
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center space-x-6">
          <NavLink 
            to="/" 
            className={({ isActive }) => isActive ? activeLinkStyle : inactiveLinkStyle}
          >
            Home
          </NavLink>
          <NavLink 
            to="/courses" 
            className={({ isActive }) => isActive ? activeLinkStyle : inactiveLinkStyle}
          >
            Courses
          </NavLink>
          
          {isAuthenticated ? (
            <>
              <NavLink 
                to={dashboardPath}
                className={inactiveLinkStyle}
              >
                Dashboard
              </NavLink>
              <button 
                onClick={logout} 
                className="text-sm font-semibold text-gray-700 hover:text-indigo-600 transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink 
                to="/login" 
                className={inactiveLinkStyle}
              >
                Login
              </NavLink>
              <Link to="/register" className="bg-indigo-600 text-white py-2 px-4 rounded-md text-sm font-semibold hover:bg-indigo-700 transition-colors shadow-sm">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;

