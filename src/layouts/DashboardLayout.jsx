import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar.jsx'; // Use relative path

const DashboardLayout = () => {
  return (
    // This creates the two-column layout:
    // 1. A fixed-width sidebar (w-64)
    // 2. A content area that fills the rest of the screen (flex-1)
    <div className="flex h-screen bg-gray-100">
      
      {/* Column 1: The Sidebar */}
      <Sidebar />
      
      {/* Column 2: The Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* Main content, with its own scrolling */}
        <main className="flex-grow p-6 md:p-10 overflow-y-auto">
          {/* All our pages (AdminDashboard, ManageUsers, etc.)
              will be rendered here with the pop-in animation */}
          <div className="animate-pop-in">
            <Outlet />
          </div>
        </main>
        
      </div>
    </div>
  );
};

export default DashboardLayout;

