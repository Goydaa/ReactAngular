import { useState } from 'react';

// Упражнение 2 (ч.3): переключатель темы light / dark.
// Словарь стилей по теме — чище, чем набор тернарников.
const themes = {
  light: { background: '#ffffff', color: '#1e293b', border: '#e2e8f0' },
  dark: { background: '#1e293b', color: '#f1f5f9', border: '#475569' },
};

function ThemeSwitcher() {
  const [theme, setTheme] = useState('light');
  const colors = themes[theme];

  return (
    <div
      style={{
        background: colors.background,
        color: colors.color,
        border: `1px solid ${colors.border}`,
        borderRadius: 8,
        padding: 16,
        transition: 'all 0.2s',
      }}
    >
      <p style={{ marginTop: 0 }}>
        Текущая тема: <b>{theme === 'light' ? 'светлая ☀️' : 'тёмная 🌙'}</b>
      </p>
      <button
        onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        style={{ padding: '8px 14px', cursor: 'pointer' }}
      >
        Переключить тему
      </button>
    </div>
  );
}

export default ThemeSwitcher;
