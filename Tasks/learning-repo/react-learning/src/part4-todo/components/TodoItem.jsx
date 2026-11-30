import { useState } from 'react';

const priorityColors = { low: '#10b981', medium: '#f59e0b', high: '#ef4444' };

// Один элемент списка.
function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  // Локальное состояние редактирования — родителю знать о нём не нужно
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [error, setError] = useState(''); // упр. 9: ошибка валидации

  function handleSave() {
    const trimmed = editText.trim();

    // Упражнение 9: пустое название сохранить нельзя
    if (!trimmed) {
      setError('Название не может быть пустым');
      return; // остаёмся в режиме редактирования
    }

    onEdit(todo.id, trimmed);
    setError('');
    setIsEditing(false);
  }

  function handleCancel() {
    setEditText(todo.text);
    setError('');
    setIsEditing(false);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') handleCancel();
  }

  return (
    <li
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 10,
        padding: '12px 12px 12px 8px',
        borderBottom: '1px solid #eee',
        borderLeft: `4px solid ${priorityColors[todo.priority]}`,
        background: 'white',
      }}
    >
      <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />

      {isEditing ? (
        <input
          value={editText}
          onChange={(e) => {
            setEditText(e.target.value);
            if (error) setError(''); // убираем ошибку, как только пользователь печатает
          }}
          onKeyDown={handleKeyDown}
          autoFocus
          style={{
            flex: 1, padding: 6, borderRadius: 6,
            border: `1px solid ${error ? '#ef4444' : '#ddd'}`,
          }}
        />
      ) : (
        <span
          onDoubleClick={() => setIsEditing(true)}
          title="Двойной клик — редактировать"
          style={{
            flex: 1,
            cursor: 'pointer',
            textDecoration: todo.done ? 'line-through' : 'none',
            color: todo.done ? '#999' : '#1e293b',
          }}
        >
          {todo.text}
        </span>
      )}

      {isEditing ? (
        <>
          <button onClick={handleSave} style={{ cursor: 'pointer' }}>💾</button>
          <button onClick={handleCancel} style={{ cursor: 'pointer' }}>✖️</button>
        </>
      ) : (
        <button
          onClick={() => onDelete(todo.id)}
          style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: 18, color: '#ef4444' }}
        >
          ✕
        </button>
      )}

      {/* Сообщение об ошибке на всю ширину строки */}
      {error && (
        <span style={{ flexBasis: '100%', color: '#ef4444', fontSize: 13, paddingLeft: 26 }}>
          {error}
        </span>
      )}
    </li>
  );
}

export default TodoItem;
