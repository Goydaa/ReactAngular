import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

// Мини-проект ч.7: todo, который переживает перезагрузку страницы.
const STORAGE_KEY = 'todos-v1';

function TodoForm({ onAdd }) {
  const [text, setText] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setText('');
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8 }}>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Новая задача..." style={{ flex: 1, padding: 10 }} />
      <button type="submit" style={{ padding: '10px 20px' }}>Добавить</button>
    </form>
  );
}

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: '1px solid #eee' }}>
      <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />
      <span style={{ flex: 1, textDecoration: todo.done ? 'line-through' : 'none', color: todo.done ? '#999' : '#1e293b' }}>
        {todo.text}
      </span>
      <button onClick={() => onDelete(todo.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>✕</button>
    </li>
  );
}

function TodoPersist() {
  const [todos, setTodos] = useLocalStorage(STORAGE_KEY, []);

  const addTodo = (text) => setTodos((prev) => [...prev, { id: crypto.randomUUID(), text, done: false }]);
  const toggleTodo = (id) => setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const deleteTodo = (id) => setTodos((prev) => prev.filter((t) => t.id !== id));
  const clearAll = () => {
    if (window.confirm('Удалить все задачи?')) setTodos([]);
  };

  const doneCount = todos.filter((t) => t.done).length;

  return (
    <div>
      <TodoForm onAdd={addTodo} />
      <p style={{ color: '#666', fontSize: 14 }}>Всего: {todos.length} | Выполнено: {doneCount}</p>

      {todos.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#999', padding: 20 }}>Задач пока нет. Добавь первую — она переживёт перезагрузку!</p>
      ) : (
        <>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {todos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} onToggle={toggleTodo} onDelete={deleteTodo} />
            ))}
          </ul>
          <button onClick={clearAll} style={{ marginTop: 12, color: '#ef4444' }}>Очистить всё</button>
        </>
      )}
    </div>
  );
}

export default TodoPersist;
