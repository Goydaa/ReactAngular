import { createContext, useCallback, useMemo } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';

export const AuthContext = createContext(null);

// Упражнение 2 (ч.9): авторизация через Context (демо, без сервера).
export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage('auth-user', null);

  const login = useCallback((name) => setUser({ name }), [setUser]);
  const logout = useCallback(() => setUser(null), [setUser]);

  const value = useMemo(() => ({ user, login, logout }), [user, login, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
