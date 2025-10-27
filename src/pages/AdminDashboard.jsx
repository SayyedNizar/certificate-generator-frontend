import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/auth-context.jsx';
import PageHeader from '../components/PageHeader.jsx';

// Reusable card component
const DashboardCard = ({ icon, title, description, linkTo }) => (
  <Link
    to={linkTo}
    className="group relative block rounded-2xl p-6 overflow-hidden 
               bg-white/10 backdrop-blur-lg border border-white/20 
               shadow-lg hover:shadow-2xl hover:border-indigo-400 
               transition-all duration-500 transform hover:-translate-y-1"
  >
    {/* Glow background effect */}
    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-blue-500/20 blur-xl"></div>

    {/* Content */}
    <div className="relative flex items-center mb-4">
      <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-xl 
                      bg-gradient-to-r from-indigo-500 to-blue-500 text-white 
                      shadow-md shadow-indigo-500/30 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="ml-4 text-lg font-semibold text-white tracking-wide group-hover:text-indigo-300 transition-colors">
        {title}
      </h3>
    </div>
    <p className="relative text-gray-300 text-sm leading-relaxed group-hover:text-gray-100 transition-colors">
      {description}
    </p>
  </Link>
);

// SVG icons
const UploadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
  </svg>
);
const BookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);
const UsersIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197m0 0A5.995 5.995 0 003 12a6 6 0 00-6 6v1h12z" />
  </svg>
);
const CertificateIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);
const AwardIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

const AdminDashboard = () => {
  const { user } = useAuth();
  const adminName = user?.email || 'Admin';

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-950 to-blue-900 p-8 text-white transition-colors duration-1000">
      {/* Header */}
      <PageHeader
        title="Admin Dashboard"
        description={`Welcome back, ${adminName}. Manage your platform here.`}
        buttonText="Create New Course"
        buttonTo="/admin/create-course"
      />

      {/* Action Cards Grid */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <DashboardCard
          icon={<UploadIcon />}
          title="Bulk Generate Certificates"
          description="Upload a CSV file to generate certificates for multiple users."
          linkTo="/admin/bulk-generate"
        />
        <DashboardCard
          icon={<AwardIcon />}
          title="Issue Single Certificate"
          description="Manually assign a new certificate to a specific student."
          linkTo="/admin/create-certificate"
        />
        <DashboardCard
          icon={<BookIcon />}
          title="Manage Courses"
          description="Create, view, edit, and delete all courses on the platform."
          linkTo="/admin/manage-courses"
        />
        <DashboardCard
          icon={<UsersIcon />}
          title="Manage Users"
          description="View, edit, and delete all user accounts."
          linkTo="/admin/manage-users"
        />
        <DashboardCard
          icon={<CertificateIcon />}
          title="View All Certificates"
          description="Browse all certificates that have been issued on the platform."
          linkTo="/admin/view-certificates"
        />
      </div>
    </div>
  );
};

export default AdminDashboard;
