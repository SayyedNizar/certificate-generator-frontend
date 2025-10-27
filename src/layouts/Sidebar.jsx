import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../context/auth-context.jsx';
import {
  LayoutDashboard,
  Book,
  Users,
  Award,
  Upload,
  FileCheck,
  LogOut,
  BookCopy,
  UserSquare,
} from 'lucide-react';

const SidebarLink = ({ to, icon: Icon, children }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center px-4 py-3 rounded-lg text-sm font-semibold tracking-wide transition-all duration-300 backdrop-blur-md ${
        isActive
          ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/30'
          : 'text-gray-300 hover:bg-white/10 hover:text-white hover:translate-x-1'
      }`
    }
  >
    <Icon className="h-5 w-5 mr-3" />
    {children}
  </NavLink>
);

const Sidebar = () => {
  const { user, logout } = useAuth();

  const isAdmin = user?.roles?.includes('ADMIN');
  const isInstructor = user?.roles?.includes('INSTRUCTOR');
  const isStudent = user?.roles?.includes('STUDENT');

  return (
    <div className="flex h-screen w-64 flex-col overflow-y-auto bg-gradient-to-b from-gray-900 via-indigo-900 to-blue-900 p-4 shadow-xl border-r border-white/10">
      <div className="flex-1 flex flex-col">
        {/* Logo/Header */}
        <Link to="/" className="flex items-center px-4 py-2 mb-8">
          <div className="flex items-center justify-center bg-gradient-to-r from-blue-500 to-indigo-600 p-2 rounded-lg shadow-md">
            <svg
              className="h-6 w-6 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
          </div>
          <h1 className="ml-3 text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
            CertifyMe
          </h1>
        </Link>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-2">
          {isStudent && (
            <SidebarLink to="/student-dashboard" icon={LayoutDashboard}>
              My Dashboard
            </SidebarLink>
          )}

          {isInstructor && (
            <>
              <SidebarLink to="/instructor-dashboard" icon={LayoutDashboard}>
                Dashboard
              </SidebarLink>
              <SidebarLink to="/instructor/my-courses" icon={BookCopy}>
                Manage My Courses
              </SidebarLink>
              <SidebarLink to="/admin/create-course" icon={Book}>
                Create Course
              </SidebarLink>
              <SidebarLink to="/admin/create-certificate" icon={Award}>
                Issue Certificate
              </SidebarLink>
            </>
          )}

          {isAdmin && (
            <>
              <SidebarLink to="/admin-dashboard" icon={LayoutDashboard}>
                Admin Dashboard
              </SidebarLink>
              <SidebarLink to="/admin/manage-courses" icon={BookCopy}>
                Manage Courses
              </SidebarLink>
              <SidebarLink to="/admin/manage-users" icon={Users}>
                Manage Users
              </SidebarLink>
              <SidebarLink to="/admin/view-certificates" icon={FileCheck}>
                All Certificates
              </SidebarLink>
              <SidebarLink to="/admin/bulk-generate" icon={Upload}>
                Bulk Generation
              </SidebarLink>
              <SidebarLink to="/admin/create-certificate" icon={Award}>
                Issue Certificate
              </SidebarLink>
            </>
          )}
        </nav>
      </div>

      {/* User Profile / Logout */}
      <div className="mt-8 border-t border-white/10 pt-4">
        <div className="p-4 rounded-lg bg-white/10 backdrop-blur-md shadow-inner">
          <div className="flex items-center">
            <UserSquare className="h-8 w-8 text-gray-300" />
            <div className="ml-3">
              <p className="text-sm font-semibold text-white truncate">{user?.email}</p>
              <p className="text-xs text-gray-400">
                {isAdmin ? 'Admin' : isInstructor ? 'Instructor' : 'Student'}
              </p>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full mt-4 flex items-center justify-center px-4 py-2 rounded-md text-sm font-medium text-gray-200 bg-gradient-to-r from-indigo-600/80 to-blue-500/80 hover:from-indigo-700 hover:to-blue-600 transition-all duration-300 hover:shadow-md"
          >
            <LogOut className="h-5 w-5 mr-2" />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
