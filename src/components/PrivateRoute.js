// components/PrivateRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ component: Component }) => {
  const isAuthenticated = localStorage.getItem('token'); // Check for token in localStorage

  return isAuthenticated ? <Component /> : <Navigate to="/login" />;
};

export default PrivateRoute;
