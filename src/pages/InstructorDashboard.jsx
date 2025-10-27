import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/auth-context.jsx';

// Reusable dashboard card
const DashboardCard = ({ icon, title, description, linkTo }) => (
  <Link
    to={linkTo}
    className="block bg-white/90 backdrop-blur-lg rounded-2xl shadow-lg p-6 hover:shadow-2xl hover:-translate-y-2 hover:bg-gradient-to-br from-blue-50 to-indigo-100 transition-all duration-300 border border-transparent hover:border-blue-300"
  >
    <div className="flex items-center mb-4">
      <div className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-full p-3 shadow-md">
        {icon}
      </div>
      <h3 className="ml-4 text-xl font-semibold text-gray-800">{title}</h3>
    </div>
    <p className="text-gray-600">{description}</p>
  </Link>
);

// SVG icons
const BookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

const ListIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
  </svg>
);

const AwardIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

const InstructorDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-indigo-200 to-blue-300 px-8 py-12 flex flex-col items-center">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-gray-800 drop-shadow-sm">Instructor Dashboard</h1>
        <p className="mt-3 text-lg text-gray-700">
          Welcome, <span className="font-semibold text-indigo-600">{user?.email}</span>. Manage your courses below.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 w-full max-w-6xl">
        <DashboardCard
          icon={<AwardIcon />}
          title="Issue Single Certificate"
          description="Manually assign a new certificate to a specific student."
          linkTo="/admin/create-certificate"
        />
        <DashboardCard
          icon={<BookIcon />}
          title="Create a New Course"
          description="Author a new course and add it to the platform's catalog."
          linkTo="/admin/create-course"
        />
        <DashboardCard
          icon={<ListIcon />}
          title="Manage My Courses"
          description="View, edit, or delete the courses that you have created."
          linkTo="/instructor/my-courses"
        />
      </div>
    </div>
  );
};

export default InstructorDashboard;
