import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { authApi } from "../services/services.ts";
import { getToken, setToken } from "../services/client.ts";
import type { AuthResponse } from "../types/api.ts";
import { capitalize } from "../utils/format.ts";

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role?: string;
  mobileNumber?: string | null;
  profilePhoto?: string | null;
}

interface Auth {
  user: AuthUser | null;
  /** false until we have checked the saved token once */
  ready: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateUser: (patch: Partial<AuthUser>) => void;
}

const AuthContext = createContext<Auth | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [ready, setReady] = useState(false);

  const accept = useCallback((d: AuthResponse) => {
    setToken(d.token);
    setUser({ id: d.user.id, name: capitalize(d.user.name), email: d.user.email, role:d.user.role, mobileNumber:d.user.mobileNumber, profilePhoto:d.user.profilePhoto });
  }, []);

  // Restore the login after a refresh
  useEffect(() => {
    if (!getToken()) {
      setReady(true);
      return;
    }
    authApi
      .me()
      .then((d) => setUser({ id: d.user.id, name: capitalize(d.user.name), email: d.user.email, role:d.user.role, mobileNumber:d.user.mobileNumber, profilePhoto:d.user.profilePhoto }))
      .catch(() => setToken(null))
      .finally(() => setReady(true));
  }, []);

  const login = useCallback(async (email: string, password: string) => accept(await authApi.login(email, password)), [accept]);
  const register = useCallback(
    async (name: string, email: string, password: string) => accept(await authApi.register(name, email, password)),
    [accept],
  );
  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
  }, []);

  const updateUser = useCallback((patch: Partial<AuthUser>) => setUser(old => old ? ({...old,...patch}) : old), []);
  const value = useMemo(() => ({ user, ready, login, register, logout, updateUser }), [user, ready, login, register, logout, updateUser]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): Auth {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
