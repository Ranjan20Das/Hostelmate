


import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("hostelUser");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  // persist user
  useEffect(() => {
    if (user) localStorage.setItem("hostelUser", JSON.stringify(user));
    else localStorage.removeItem("hostelUser");
  }, [user]);

  const login = (userData) => {
    setUser(userData); // userData should be object like { email: "...", name: "..."}
  };

  const logout = () => {
    setUser(null);
    // localStorage cleanup is handled by effect
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
export default AuthProvider;