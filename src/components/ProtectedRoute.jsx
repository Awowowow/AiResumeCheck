import React from 'react'
import HomePage from './homepage'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router'

const ProtectedRoute = ({children}) => {
    const userData = useSelector((store) => store.user)
    if (!userData) {
      return <Navigate to="/login" />;
    }
  return children;

}

export default ProtectedRoute