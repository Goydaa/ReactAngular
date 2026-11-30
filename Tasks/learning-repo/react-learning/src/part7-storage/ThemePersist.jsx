import { useLocalStorage } from '../hooks/useLocalStorage';

// Упражнение 2 (ч.7): тема сохраняется и применяется сразу, без «мигания».
// Почему нет мигания: хук читает localStorage в ЛЕНИВОЙ инициализации useState,
// то есть ещё ДО первого рендера. Если бы читали в useEffect — сначала отрисовалась бы
// светлая тема, и только потом тёмная (то самое «мигание»).
const themes = {
  light: { background: '#ffffff', color: '#1e293b', border: '#e2e8f0' },
  dark: { background: '#1e293b', color: '#f1f5f9', border: '#475569' },
};

function ThemePersist() {
  const [theme, setTheme] = useLocalStorage('theme-persist', 'light');
  const c = themes[theme] ?? themes.light; // защита от «мусора» в хранилище

  return (
    <div style={{ background: c.background, color: c.color, border: `1px solid ${c.border}`, borderRadius: 8, padding: 16 }}>
      <p style={{ marginTop: 0 }}>Тема: <b>{theme === 'dark' ? 'тёмная 🌙' : 'светлая ☀️'}</b></p>
      <button onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}>Переключить</button>
    </div>
  );
}

export default ThemePersist;
