import { useTheme } from '../hooks';

const palette = {
  light: { background: '#ffffff', color: '#1e293b', border: '#e2e8f0' },
  dark: { background: '#1e293b', color: '#f1f5f9', border: '#475569' },
};

// Глубокая вложенность БЕЗ prop drilling: Panel → Sidebar → Menu → ThemeButton.
// Пропсы theme нигде не передаются — каждый берёт значение из контекста сам.
function ThemeButton() {
  const { theme, toggleTheme } = useTheme();
  return <button onClick={toggleTheme}>Тема: {theme === 'light' ? '☀️ светлая' : '🌙 тёмная'} (нажми)</button>;
}
function Menu() { return <div style={{ marginTop: 8 }}><ThemeButton /></div>; }
function Sidebar() { return <aside><small>Sidebar → Menu → Button</small><Menu /></aside>; }

function ThemeDemo() {
  const { theme } = useTheme();
  const c = palette[theme];
  return (
    <div style={{ background: c.background, color: c.color, border: `1px solid ${c.border}`, borderRadius: 8, padding: 16 }}>
      <Sidebar />
    </div>
  );
}

export default ThemeDemo;
