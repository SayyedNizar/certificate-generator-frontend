import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useAuth } from './context/auth-context.jsx';
import { Toaster } from 'react-hot-toast'; // 1. Import the Toaster

// Layouts
import MainLayout from './layouts/MainLayout.jsx';
import DashboardLayout from './layouts/DashboardLayout.jsx';
import ProtectedRoute from './utils/ProtectedRoute.jsx';

// Public Pages
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import CoursesPage from './pages/CoursesPage.jsx';

// Protected Pages
import StudentDashboard from './pages/StudentDashboard.jsx';
import InstructorDashboard from './pages/InstructorDashboard.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import CreateCoursePage from './pages/CreateCoursePage.jsx';
import BulkGeneratePage from './pages/BulkGeneratePage.jsx';
import ManageUsersPage from './pages/ManageUsersPage.jsx';
import ManageCoursesPage from './pages/ManageCoursesPage.jsx';
import EditCoursePage from './pages/EditCoursePage.jsx';
import EditUserPage from './pages/EditUserPage.jsx';
import ManageCertificatesPage from './pages/ManageCertificatesPage.jsx';
import ManageMyCoursesPage from './pages/ManageMyCoursesPage.jsx';
import CreateCertificatePage from './pages/CreateCertificatePage.jsx';

const App = () => {
  const { isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900">
        <div className="text-2xl font-semibold text-white">Loading Application...</div>
      </div>
    );
  }

  return (
    <>
      {/* 2. Add the Toaster component here. It will be available on all pages. */}
      <Toaster 
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#363636',
            color: '#fff',
          },
        }}
      />
      
      {/* 3. Your existing routes */}
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="courses" element={<CoursesPage />} />
        </Route>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="student-dashboard" element={<StudentDashboard />} />
            <Route path="instructor-dashboard" element={<InstructorDashboard />} />
            <Route path="instructor/my-courses" element={<ManageMyCoursesPage />} />
            <Route path="admin-dashboard" element={<AdminDashboard />} />
            <Route path="admin/create-course" element={<CreateCoursePage />} />
            <Route path="admin/create-certificate" element={<CreateCertificatePage />} />
            <Route path="admin/manage-courses" element={<ManageCoursesPage />} />
            <Route path="admin/manage-courses/edit/:id" element={<EditCoursePage />} />
            <Route path="admin/manage-users" element={<ManageUsersPage />} />
            <Route path="admin/manage-users/edit/:id" element={<EditUserPage />} />
            <Route path="admin/view-certificates" element={<ManageCertificatesPage />} />
            <Route path="admin/bulk-generate" element={<BulkGeneratePage />} />
          </Route>
        </Route>
      </Routes>
    </>
  );
};

export default App;

