
import { useEffect, useState } from "react";
import AuthContext from "./AuthContextValue";
import api from "../services/api";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    if (!localStorage.getItem("token")) {
      localStorage.removeItem("user");
      return null;
    }
    const savedUser = localStorage.getItem("user");
    if (!savedUser) return null;
    try {
      return JSON.parse(savedUser);
    } catch {
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      return null;
    }
  });
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem("token")));

  useEffect(() => {
    const handleUnauthorized = () => setUser(null);
    window.addEventListener("promptvault:unauthorized", handleUnauthorized);

    const token = localStorage.getItem("token");
    if (!token) {
      return () => window.removeEventListener("promptvault:unauthorized", handleUnauthorized);
    }

    api.get("/auth/me")
      .then(({ data }) => {
        const currentUser = data.user;
        localStorage.setItem("user", JSON.stringify(currentUser));
        setUser(currentUser);
      })
      .catch((error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          setUser(null);
        }
      })
      .finally(() => setLoading(false));

    return () => window.removeEventListener("promptvault:unauthorized", handleUnauthorized);
  }, []);

  const login = (userData, token) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  const updateUser = (userData) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  return (
    <AuthContext.Provider
      value={{ user, login, logout, updateUser, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
};
