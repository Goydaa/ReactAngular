import { createContext, useCallback, useContext, useMemo, type ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

// Контракт контекста. Добавили clearFavorites (задание 1.2):
// если забыть положить его в value — TS сразу покажет ошибку в FavoritesProvider.
interface FavoritesContextValue {
  favorites: number[];
  toggleFavorite: (id: number) => void;
  isFavorite: (id: number) => boolean;
  clearFavorites: () => void;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

interface FavoritesProviderProps {
  children: ReactNode;
}

export function FavoritesProvider({ children }: FavoritesProviderProps) {
  const [favorites, setFavorites] = useLocalStorage<number[]>('favorites', []);

  const toggleFavorite = useCallback(
    (id: number) => {
      setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    },
    [setFavorites]
  );

  const clearFavorites = useCallback(() => setFavorites([]), [setFavorites]);

  const isFavorite = useCallback((id: number) => favorites.includes(id), [favorites]);

  // useMemo: стабильный объект value — потребители не перерисовываются зря
  const value = useMemo<FavoritesContextValue>(
    () => ({ favorites, toggleFavorite, isFavorite, clearFavorites }),
    [favorites, toggleFavorite, isFavorite, clearFavorites]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

// Единственное место, где обрабатываем «нет Provider»
export function useFavorites(): FavoritesContextValue {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider');
  return ctx;
}
