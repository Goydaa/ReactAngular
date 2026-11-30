import type { CSSProperties } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

export default function Layout() {
  const { favorites, clearFavorites } = useFavorites();

  const linkStyle = ({ isActive }: { isActive: boolean }): CSSProperties => ({
    padding: '8px 14px',
    borderRadius: 8,
    textDecoration: 'none',
    fontWeight: isActive ? 600 : 400,
    color: isActive ? '#fff' : '#374151',
    background: isActive ? '#3b82f6' : 'transparent',
  });

  return (
    <div>
      <header style={{ display: 'flex', gap: 4, padding: 12, borderBottom: '1px solid #e5e7eb', background: 'white', alignItems: 'center' }}>
        <NavLink to="/" style={linkStyle} end>Главная</NavLink>
        <NavLink to="/tasks" style={linkStyle}>Задачи</NavLink>

        <span style={{ marginLeft: 'auto', fontSize: 14 }}>⭐ {favorites.length}</span>

        {/* Задание 1.2: кнопка видна только если есть избранное */}
        {favorites.length > 0 && (
          <button onClick={clearFavorites} style={{ padding: '6px 10px', cursor: 'pointer' }}>
            Очистить избранное
          </button>
        )}
      </header>
      <main style={{ maxWidth: 720, margin: '0 auto', padding: 20 }}>
        <Outlet />
      </main>
    </div>
  );
}
