import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import DashboardLayout from '@/layouts/DashboardLayout';
import Login from '@/pages/Login';
import OwnerDashboard from '@/pages/OwnerDashboard';
import ManagerDashboard from '@/pages/ManagerDashboard';
import EmployeeDashboard from '@/pages/EmployeeDashboard';
import Unauthorized from '@/pages/Unauthorized';
import NotFound from '@/pages/NotFound';
import ProtectedRoute from '@/components/ProtectedRoute';
import { useAuth } from '@/hooks/useAuth';

// Route wrapper for Login page: redirects logged-in users to their respective dashboard
const PublicLoginRoute: React.FC = () => {
  const { user, isAuthenticated } = useAuth();

  if (isAuthenticated && user) {
    switch (user.role) {
      case 'owner':
        return <Navigate to="/owner/dashboard" replace />;
      case 'manager':
        return <Navigate to="/manager/dashboard" replace />;
      case 'employee':
      default:
        return <Navigate to="/employee/dashboard" replace />;
    }
  }

  return <Login />;
};

// Root index redirect component based on active auth user role
const RootRedirect: React.FC = () => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  switch (user.role) {
    case 'owner':
      return <Navigate to="/owner/dashboard" replace />;
    case 'manager':
      return <Navigate to="/manager/dashboard" replace />;
    case 'employee':
    default:
      return <Navigate to="/employee/dashboard" replace />;
  }
};

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <PublicLoginRoute />,
  },
  {
    path: '/unauthorized',
    element: <Unauthorized />,
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <RootRedirect />,
      },
      {
        path: 'owner/dashboard',
        element: (
          <ProtectedRoute allowedRoles={['owner']}>
            <OwnerDashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: 'manager/dashboard',
        element: (
          <ProtectedRoute allowedRoles={['owner', 'manager']}>
            <ManagerDashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: 'employee/dashboard',
        element: (
          <ProtectedRoute allowedRoles={['owner', 'manager', 'employee']}>
            <EmployeeDashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);

export default router;
