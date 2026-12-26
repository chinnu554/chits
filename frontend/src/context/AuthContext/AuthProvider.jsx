import { useEffect, useState } from "react";
import { authService } from "../../features/auth/services/authService.js";
import { AuthContext } from "./AuthContext.js";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem("token") || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeMe = async () => {
      const storedToken = localStorage.getItem("token");

      if (!storedToken) {
        setToken(null);
        setLoading(false);
        return;
      }

      try {
        const result = await authService.me();
        const authenticatedUser = result?.data;

        if (!authenticatedUser) {
          throw new Error(
            result?.message || "Error occurred while fetching user",
          );
        }

        setUser(authenticatedUser);
      } catch {
        localStorage.removeItem("token");
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    initializeMe();
  }, []);

  async function login(credentials) {
    try {
      const result = await authService.login(credentials);
      const { token: authToken, user: authenticatedUser } = result.data;

      if (!authToken) {
        throw new Error("Authentication token not received");
      }

      localStorage.setItem("token", authToken);
      setToken(authToken);
      setUser(authenticatedUser);
      return authenticatedUser;
    } finally {
      setLoading(false);
    }
  }

  async function registerUser(userData) {
    try {
      setLoading(true);
      const result = await authService.registerUser(userData);
      const registeredUser = result?.data;

      if (!registeredUser) {
        throw new Error(
          result?.message || "Error occurred while registering user",
        );
      }

      return registeredUser;
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem("token");
    setUser(null);
    setToken(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        token,
        isAuthenticated: Boolean(user),
        login,
        registerUser,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
