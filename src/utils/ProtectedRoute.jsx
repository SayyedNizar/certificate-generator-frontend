import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/auth-context';

const ProtectedRoute = () => {
  // Get the authentication status from our global context.
  const { isAuthenticated } = useAuth();

  // If the user is authenticated, render the <Outlet />.
  // The <Outlet /> is a placeholder that React Router will replace with the
  // actual page component (e.g., <StudentDashboard />).
  if (isAuthenticated) {
    return <Outlet />;
  }

  // If the user is not authenticated, use the <Navigate> component
  // to redirect them to the /login page.
  return <Navigate to="/login" />;
};

export default ProtectedRoute;

