



import React, { createContext, useContext, useState, useEffect } from "react";

const RoleContext = createContext();

export const RoleProvider = ({ children }) => {
  const [role, setRole] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("hostelRole");
    if (stored) setRole(stored);
  }, []);

  useEffect(() => {
    if (role) localStorage.setItem("hostelRole", role);
    else localStorage.removeItem("hostelRole");
  }, [role]);

  return <RoleContext.Provider value={{ role, setRole }}>{children}</RoleContext.Provider>;
};

export const useRole = () => useContext(RoleContext);
