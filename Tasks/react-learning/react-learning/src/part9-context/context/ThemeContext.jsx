import { createContext, useCallback, useMemo } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';

export const ThemeContext = createContext(null);

// Упражнение 1 (ч.9): тема через Context, значение в localStorage.
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('theme-context', 'light');

  const toggleTheme = useCallback(() => setTheme((t) => (t === 'light' ? 'dark' : 'light')), [setTheme]);

  // useMemo: объект value стабилен, пока theme не изменился (иначе все потребители
  // перерисовывались бы при каждом рендере провайдера — главная ловушка Context)
  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
