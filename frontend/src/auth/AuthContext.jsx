import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { fetchProfile } from "../api/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(token));

  useEffect(() => {
    let alive = true;

    async function load() {
      if (!token) {
        setUser(null);
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const profile = await fetchProfile();
        if (alive) setUser(profile);
      } catch (e) {
        // token invalid/expired
        localStorage.removeItem("token");
        if (alive) {
          setToken(null);
          setUser(null);
        }
      } finally {
        if (alive) setLoading(false);
      }
    }

    load();
    return () => (alive = false);
  }, [token]);

  const value = useMemo(
    () => ({
      token,
      user,
      loading,
      setAuth: (newToken) => {
        localStorage.setItem("token", newToken);
        setToken(newToken);
      },
      logout: () => {
        localStorage.removeItem("token");
        setToken(null);
        setUser(null);
      }
    }),
    [token, user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
