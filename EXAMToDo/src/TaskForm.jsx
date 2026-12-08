import { useState } from 'react';

export default function TaskForm({ onAdd }) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (text.trim() === '') {
      setError('Введите текст задачи');
      return;
    }

    onAdd(text.trim());
    setText('');
    setError('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Новая задача"
      />
      <button type="submit" className="btn btn-primary">Добавить</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}
