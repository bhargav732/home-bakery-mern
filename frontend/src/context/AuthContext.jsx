import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('bakery_user');
    return saved ? JSON.parse(saved) : null;
  });

  const loginUser = (data) => {
    localStorage.setItem('bakery_token', data.token);
    localStorage.setItem('bakery_user', JSON.stringify(data));
    setUser(data);
  };

  const logoutUser = () => {
    localStorage.removeItem('bakery_token');
    localStorage.removeItem('bakery_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loginUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
