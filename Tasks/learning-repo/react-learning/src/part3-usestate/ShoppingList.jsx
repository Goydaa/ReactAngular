import { useState } from 'react';

// Упражнение 4 (ч.3): список покупок — добавление и удаление.
function ShoppingList() {
  const [items, setItems] = useState([]); // [{ id, name }]
  const [name, setName] = useState('');

  function handleAdd(e) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;

    // Новый массив через spread (не мутируем состояние)
    setItems((prev) => [...prev, { id: Date.now(), name: trimmed }]);
    setName('');
  }

  function handleDelete(id) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div>
      <form onSubmit={handleAdd} style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Что купить?"
          style={{ flex: 1, padding: 10 }}
        />
        <button type="submit" style={{ padding: '10px 16px', cursor: 'pointer' }}>
          Добавить
        </button>
      </form>

      {items.length === 0 ? (
        <p style={{ color: '#999' }}>Список пуст 🛒</p>
      ) : (
        <ul style={{ paddingLeft: 20, margin: 0 }}>
          {items.map((item) => (
            <li key={item.id} style={{ marginBottom: 6 }}>
              {item.name}{' '}
              <button
                onClick={() => handleDelete(item.id)}
                style={{ border: 'none', background: 'transparent', color: '#ef4444', cursor: 'pointer' }}
                aria-label={`Удалить ${item.name}`}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ShoppingList;
