import { useEffect, useState } from 'react';
import { getPosts } from './api';

// Упражнение 3 (ч.5): пагинация. Смена page перезапускает эффект.
const LIMIT = 10;
const TOTAL_POSTS = 100; // в jsonplaceholder всегда 100 постов
const TOTAL_PAGES = TOTAL_POSTS / LIMIT;

function PostsPagination() {
  const [page, setPage] = useState(1);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    getPosts(page, LIMIT, controller.signal)
      .then(setPosts)
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    // Быстро кликаем «Вперёд» несколько раз — старые запросы отменяются
    return () => controller.abort();
  }, [page]);

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 12 }}>
        <button onClick={() => setPage((p) => p - 1)} disabled={page === 1 || loading}>← Назад</button>
        <span>Страница {page} из {TOTAL_PAGES}</span>
        <button onClick={() => setPage((p) => p + 1)} disabled={page === TOTAL_PAGES || loading}>Вперёд →</button>
      </div>

      {loading && <p>Загрузка...</p>}
      {error && <p style={{ color: 'red' }}>Ошибка: {error}</p>}
      {!loading && !error && posts.length === 0 && <p>Постов нет</p>}

      {!loading && !error && (
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {posts.map((post) => (
            <li key={post.id} style={{ padding: '8px 0', borderBottom: '1px solid #eee' }}>
              <strong>#{post.id}</strong> {post.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default PostsPagination;
