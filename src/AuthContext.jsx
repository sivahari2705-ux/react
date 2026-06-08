import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext({ role: null, username: null, login: () => {}, logout: () => {} });

export function AuthProvider({ children }) {
  const [role, setRole] = useState(null);
  const [username, setUsername] = useState(null);

  useEffect(() => {
    const savedRole = localStorage.getItem("reactapp_role");
    const savedUser = localStorage.getItem("reactapp_username");
    if (savedRole) setRole(savedRole);
    if (savedUser) setUsername(savedUser);
  }, []);

  const login = (nextRole, user) => {
    setRole(nextRole);
    setUsername(user || null);
    try {
      localStorage.setItem("reactapp_role", nextRole);
      if (user) localStorage.setItem("reactapp_username", user);
    } catch (e) {}
  };

  const logout = () => {
    setRole(null);
    setUsername(null);
    try {
      localStorage.removeItem("reactapp_role");
      localStorage.removeItem("reactapp_username");
    } catch (e) {}
  };

  return (
    <AuthContext.Provider value={{ role, username, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
