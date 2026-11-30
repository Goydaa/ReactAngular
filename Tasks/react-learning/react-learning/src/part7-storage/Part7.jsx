import { useState } from 'react';
import Section from '../components/Section';
import TodoPersist from './TodoPersist';
import PersistentCounter from './PersistentCounter';
import ThemePersist from './ThemePersist';
import DraftNote from './DraftNote';

// Ключи, которые использует эта часть
const KEYS = ['todos-v1', 'counter-demo', 'theme-persist', 'draft-note'];

function Part7() {
  // Меняем key у блока → React пересоздаёт компоненты → они заново читают localStorage
  const [resetKey, setResetKey] = useState(0);

  // Упражнение 4 (ч.7): сброс с подтверждением
  function resetAll() {
    if (!window.confirm('Сбросить ВСЕ сохранённые данные этой страницы?')) return;
    KEYS.forEach((k) => localStorage.removeItem(k));
    setResetKey((n) => n + 1);
  }

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', padding: 24 }}>
      <h1>Часть 7: localStorage</h1>
      <p style={{ color: '#64748b' }}>Всё ниже переживает перезагрузку. Посмотреть данные: DevTools → Application → Local Storage.</p>

      <div key={resetKey}>
        <Section title="Мини-проект: Todo с localStorage"><TodoPersist /></Section>
        <Section title="1. Счётчик с сохранением"><PersistentCounter /></Section>
        <Section title="2. Тема с сохранением (без мигания)"><ThemePersist /></Section>
        <Section title="3. Черновик заметки (автосохранение, debounce 500 мс)"><DraftNote /></Section>
      </div>

      <Section title="4. Очистка с подтверждением">
        <button onClick={resetAll} style={{ padding: '10px 16px', color: '#ef4444', cursor: 'pointer' }}>🗑️ Сбросить всё</button>
      </Section>
    </div>
  );
}

export default Part7;
