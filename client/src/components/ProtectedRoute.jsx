import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          <p className="mt-4 text-slate-500 font-medium animate-pulse">Loading ShopEZ...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    // Redirect to login page but save the attempted location in history state
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (adminOnly && user.role !== 'admin') {
    // Deny access to non-admin customers attempting admin dashboard links
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
