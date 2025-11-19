import React from 'react';
import { Navigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

const AdminRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  
  if (!token) {
    return <Navigate to="/login" />;
  }

  try {
    const decoded = jwtDecode(token);
    const roles = decoded.authorities || decoded.roles || [];
    
    // Check if user has ADMIN role
    const isAdmin = roles.some(role => 
      role.authority === 'ROLE_ADMIN' || role === 'ROLE_ADMIN' || role === 'ADMIN'
    );

    if (!isAdmin) {
      return <Navigate to="/dashboard" />;
    }

    return children;
  } catch (error) {
    console.error('Error decoding token:', error);
    return <Navigate to="/login" />;
  }
};

export default AdminRoute;
