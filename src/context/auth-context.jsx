import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  // 1. We start in a loading state
  const [isLoading, setIsLoading] = useState(true);

  const login = (newToken) => {
    setToken(newToken);
  };

  const logout = () => {
    setToken(null);
  };

  useEffect(() => {
    // We're about to check the token, so set loading to true
    // (This ensures we don't try to render pages before the check is complete)
    setIsLoading(true); 
    if (token) {
      try {
        const decodedToken = jwtDecode(token);
        const userEmail = decodedToken.sub;
        const userRoles = decodedToken.roles || [];
        const userId = decodedToken.userId;

        // We now store the full user object, including roles and id
        setUser({ email: userEmail, roles: userRoles, id: userId }); 
        
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        localStorage.setItem('token', token);
      } catch (error) {
        console.error("Invalid token:", error);
        logout(); // This will clear the token and user
      }
    } else {
      // If there's no token, clear everything
      setUser(null);
      delete axios.defaults.headers.common['Authorization'];
      localStorage.removeItem('token');
    }
    // 2. We are finished checking the token
    setIsLoading(false); 
  }, [token]); // This effect re-runs whenever the 'token' state changes

  const value = {
    token,
    user,
    login,
    logout,
    isAuthenticated: !!token,
    isLoading, // 3. We provide the loading state to the rest of the app
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// This custom hook makes it easy for other components to get the auth state
export const useAuth = () => {
  return useContext(AuthContext);
};

