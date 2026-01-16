import { createContext, useState } from "react";

export const AuthGuard = createContext(null);

export const Scanner = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });
  const [token, setToken] = useState(
    localStorage.getItem("token")
  );
  const [isAuthenticated, setIsAuthenticated] = useState(!!token);

  const login = (token, user) => {
    setToken(token);
    setUser(user);
    setIsAuthenticated(true);
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  return (
    <AuthGuard.Provider
      value={{ user, token, isAuthenticated, login, logout }}
    >
      {children}
    </AuthGuard.Provider>
  );
};
