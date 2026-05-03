// src/context/AuthContext.jsx
// Global authentication context using React Context + hooks

import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [doctor, setDoctor] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load doctor from localStorage on mount
  useEffect(() => {
    const savedDoctor = localStorage.getItem('doctorData');
    const savedToken = localStorage.getItem('doctorToken');
    if (savedDoctor && savedToken) {
      setDoctor(JSON.parse(savedDoctor));
    }
    setIsLoading(false);
  }, []);

  /**
   * Login: store token + doctor info in localStorage and state
   */
  const login = (doctorData, token) => {
    localStorage.setItem('doctorToken', token);
    localStorage.setItem('doctorData', JSON.stringify(doctorData));
    setDoctor(doctorData);
  };

  /**
   * Logout: clear localStorage and state
   */
  const logout = () => {
    localStorage.removeItem('doctorToken');
    // We intentionally keep 'doctorData' to persist profile changes (name, password)
    setDoctor(null);
  };

  /**
   * UpdateDoctor: update state and localStorage
   */
  const updateDoctor = (updatedData) => {
    const newDoctor = { ...doctor, ...updatedData };
    localStorage.setItem('doctorData', JSON.stringify(newDoctor));
    setDoctor(newDoctor);
  };

  const isAuthenticated = !!doctor;

  return (
    <AuthContext.Provider value={{ doctor, isAuthenticated, isLoading, login, logout, updateDoctor }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to consume auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export default AuthContext;
