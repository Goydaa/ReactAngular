import { useMemo, useState } from 'react';
import { useDebounce } from '../hooks/useDebounce';

const fruits = ['яблоко', 'банан', 'вишня', 'груша', 'апельсин', 'ананас', 'арбуз', 'персик', 'слива', 'виноград', 'клубника', 'малина'];

// Упражнение 1 (ч.10): useDebounce + индикатор «печатает...»
function SearchDebounce() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 500);

  // Пока введённое значение не совпало с debounced — пользователь «ещё печатает»
  const isTyping = query !== debouncedQuery;

  const results = useMemo(
    () => fruits.filter((f) => f.includes(debouncedQuery.trim().toLowerCase())),
    [debouncedQuery]
  );

  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Фрукт (например: ан)" style={{ width: '100%', padding: 10 }} />
      <p style={{ height: 20, margin: '6px 0', color: '#b45309', fontSize: 13 }}>{isTyping ? '✍️ печатает...' : ''}</p>
      <p style={{ margin: '0 0 6px', color: '#64748b', fontSize: 13 }}>Ищем по: «{debouncedQuery}»</p>
      {results.length === 0 ? <p>Ничего не найдено</p> : <ul style={{ margin: 0 }}>{results.map((f) => <li key={f}>{f}</li>)}</ul>}
    </div>
  );
}

export default SearchDebounce;
