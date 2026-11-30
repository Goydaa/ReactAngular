import { useEffect, useState } from 'react';
import { fetchJson } from './api';

// Упражнение 1 (ч.5): случайный факт о кошках.
function CatFact() {
  const [fact, setFact] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Счётчик-«триггер»: кнопка «Ещё» меняет его → эффект перезапускается
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetchJson('https://catfact.ninja/fact', { signal: controller.signal })
      .then((data) => setFact(data.fact))
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [reloadKey]);

  return (
    <div>
      <div style={{ minHeight: 60 }}>
        {loading && <p>Загрузка...</p>}
        {error && <p style={{ color: 'red' }}>Ошибка: {error}</p>}
        {!loading && !error && <p style={{ fontSize: 16, lineHeight: 1.5 }}>🐱 {fact}</p>}
      </div>
      <button onClick={() => setReloadKey((k) => k + 1)} disabled={loading} style={{ padding: '8px 14px', cursor: 'pointer' }}>
        Ещё
      </button>
    </div>
  );
}

export default CatFact;
