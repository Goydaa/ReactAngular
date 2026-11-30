import { useState } from 'react';
import { useTasksDispatch } from '../hooks';

// Подписан ТОЛЬКО на dispatch — при изменении списка не перерисовывается.
function AddTask() {
  const dispatch = useTasksDispatch();
  const [text, setText] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    dispatch({ type: 'ADD', payload: { id: crypto.randomUUID(), text: trimmed, done: false } });
    setText('');
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Новая задача" style={{ flex: 1, padding: 8 }} />
      <button type="submit">Добавить</button>
    </form>
  );
}

export default AddTask;
