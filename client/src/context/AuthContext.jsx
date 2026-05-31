import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

// Create configured Axios instance
export const api = axios.create({
  baseURL: '/api',
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Initialize and load persisted user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('shopez_user');
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        setUser(parsed);
        
        // Inject token into preconfigured axios authorization header
        api.defaults.headers.common['Authorization'] = `Bearer ${parsed.token}`;
      } catch (err) {
        localStorage.removeItem('shopez_user');
      }
    }
    setLoading(false);
  }, []);

  // Register user
  const register = async (username, email, password) => {
    try {
      setError(null);
      const res = await api.post('/auth/register', { username, email, password });
      const userData = res.data.data;
      
      setUser(userData);
      localStorage.setItem('shopez_user', JSON.stringify(userData));
      api.defaults.headers.common['Authorization'] = `Bearer ${userData.token}`;
      return { success: true };
    } catch (err) {
      const errMsg = err.response?.data?.message || 'Registration failed. Please try again.';
      setError(errMsg);
      return { success: false, error: errMsg };
    }
  };

  // Login user
  const login = async (email, password) => {
    try {
      setError(null);
      const res = await api.post('/auth/login', { email, password });
      const userData = res.data.data;
      
      setUser(userData);
      localStorage.setItem('shopez_user', JSON.stringify(userData));
      api.defaults.headers.common['Authorization'] = `Bearer ${userData.token}`;
      return { success: true };
    } catch (err) {
      const errMsg = err.response?.data?.message || 'Invalid email or password.';
      setError(errMsg);
      return { success: false, error: errMsg };
    }
  };

  // Update user profile
  const updateProfile = async (username, email, password) => {
    try {
      setError(null);
      const payload = { username, email };
      if (password) payload.password = password;

      const res = await api.put('/auth/profile', payload);
      const userData = res.data.data;

      setUser(userData);
      localStorage.setItem('shopez_user', JSON.stringify(userData));
      api.defaults.headers.common['Authorization'] = `Bearer ${userData.token}`;
      return { success: true };
    } catch (err) {
      const errMsg = err.response?.data?.message || 'Profile update failed.';
      setError(errMsg);
      return { success: false, error: errMsg };
    }
  };

  // Logout user
  const logout = () => {
    setUser(null);
    localStorage.removeItem('shopez_user');
    delete api.defaults.headers.common['Authorization'];
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        register,
        login,
        logout,
        updateProfile,
        setError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
