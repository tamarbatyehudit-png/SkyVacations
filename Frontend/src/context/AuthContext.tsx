import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

export type UserRole = "user" | "admin";

export interface LoggedInUser {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  role: UserRole;
  token: string;
}

interface AuthContextType {
  user: LoggedInUser | null;
  login: (user: LoggedInUser) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<LoggedInUser | null>(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });

  function login(user: LoggedInUser) {
    localStorage.setItem("user", JSON.stringify(user));
    setUser(user);
  }

  function logout() {
    localStorage.removeItem("user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}