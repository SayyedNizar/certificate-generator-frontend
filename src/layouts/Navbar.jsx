import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          CertifyGen
        </Link>
        <ul className="flex space-x-6">
          <li>
            <Link to="/" className="hover:text-gray-300">Home</Link>
          </li>
          <li>
            <Link to="/login" className="hover:text-gray-300">Login</Link>
          </li>
          <li>
            <Link to="/register" className="hover:text-gray-300">Register</Link>
          </li>
          <li>
            <Link to="/student-dashboard" className="hover:text-gray-300">Student Dashboard</Link>
          </li>
          <li>
            <Link to="/admin-dashboard" className="hover:text-gray-300">Admin Dashboard</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;