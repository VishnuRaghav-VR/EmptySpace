import { useState } from "react";
import { AuthContext } from "./authContextValue";

const USER_KEY = "emptyspace:user";

function readStoredUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(readStoredUser);

  const login = (userData) => {
    setUser(userData);
    try {
      localStorage.setItem(USER_KEY, JSON.stringify(userData));
    } catch {
      /* storage unavailable */
    }
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem("token");
      localStorage.removeItem(USER_KEY);
    } catch {
      /* storage unavailable */
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
