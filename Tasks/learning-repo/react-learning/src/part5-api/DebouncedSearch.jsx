import { useEffect, useState } from 'react';
import { searchPosts } from './api';

// Упражнение 4 (ч.5): поиск с debounce 500 мс.
// Идея: два состояния — «то, что вводит пользователь» (value) и
// «то, что уже можно искать» (debounced). debounced обновляется
// через setTimeout, который сбрасывается cleanup-функцией при новом вводе.
const DELAY = 500;

function DebouncedSearch() {
  const [value, setValue] = useState('');
  const [debounced, setDebounced] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [requestCount, setRequestCount] = useState(0);

  // Эффект 1: debounce
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value.trim()), DELAY);
    // Новый ввод → cleanup отменяет предыдущий таймер
    return () => clearTimeout(timer);
  }, [value]);

  // Эффект 2: запрос только когда debounced изменился
  useEffect(() => {
    if (!debounced) {
      setResults([]);
      setError(null);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setError(null);
    setRequestCount((c) => c + 1);

    searchPosts(debounced, controller.signal)
      .then(setResults)
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [debounced]);

  return (
    <div>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Искать посты (например: qui)"
        style={{ width: '100%', padding: 10, marginBottom: 8 }}
      />
      <p style={{ fontSize: 13, color: '#64748b', margin: '0 0 8px' }}>
        Запрос уходит через {DELAY} мс после последнего ввода. Отправлено запросов: <b>{requestCount}</b>
      </p>

      {loading && <p>Поиск...</p>}
      {error && <p style={{ color: 'red' }}>Ошибка: {error}</p>}
      {!loading && !error && debounced && results.length === 0 && <p>Ничего не найдено</p>}

      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {results.map((post) => (
          <li key={post.id} style={{ padding: '8px 0', borderBottom: '1px solid #eee' }}>
            {post.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DebouncedSearch;
