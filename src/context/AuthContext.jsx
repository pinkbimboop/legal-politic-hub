import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

const MOCK_USERS = {
  admin: { username: "admin", password: "admin", name: "Admin Legal Hub", role: "Administrator", avatar: "AL" },
  user: { username: "user", password: "user", name: "Mahasiswa PPKn", role: "Mahasiswa", avatar: "MP" },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("lph_user");
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch { localStorage.removeItem("lph_user"); }
    }
    setLoading(false);
  }, []);

  const login = (username, password) => {
    const match = MOCK_USERS[username.toLowerCase()];
    if (match && match.password === password) {
      const userData = { username: match.username, name: match.name, role: match.role, avatar: match.avatar };
      setUser(userData);
      localStorage.setItem("lph_user", JSON.stringify(userData));
      return { success: true };
    }
    return { success: false, error: "Username atau password salah." };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("lph_user");
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
