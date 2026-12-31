import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { UserState } from '../context/UserContext';

const ProtectedRoutes = () => {
  // const user = JSON.parse(localStorage.getItem('userInfo'));
  const{user} = UserState();

  return user ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoutes;
