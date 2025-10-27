import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '/src/layouts/Header.jsx'; // Using absolute path
import Footer from '/src/layouts/Footer.jsx'; // Using absolute path

const MainLayout = () => {
  return (
    // These classes create the sticky footer and add the new dot pattern background
    <div className="min-h-screen bg-gray-50 bg-dot-pattern-indigo-100 bg-dot-pattern-size relative flex flex-col font-sans">
      <Header />
      
      {/* The main content area now grows to push the footer down.
        It's also centered with responsive padding.
      */}
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <Outlet />
      </main>
      
      <Footer />
    </div>
  );
};

export default MainLayout;

