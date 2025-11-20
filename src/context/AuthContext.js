import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authPassword, setAuthPassword] = useState('meowmaple2024'); // 預設密碼 - 請修改

  // 初始化時檢查存儲的認證狀態
  useEffect(() => {
    const savedAuth = localStorage.getItem('guideLibraryAuth');
    if (savedAuth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const login = (password) => {
    if (password === authPassword) {
      setIsAuthenticated(true);
      localStorage.setItem('guideLibraryAuth', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('guideLibraryAuth');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, setAuthPassword }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
