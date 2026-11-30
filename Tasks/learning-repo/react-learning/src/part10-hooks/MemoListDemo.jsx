import { memo, useCallback, useRef, useState } from 'react';

// Упражнение 3 (ч.10): оптимизация списка. Рендеры видны прямо в интерфейсе.
function Row({ item, onToggle }) {
  const renders = useRef(0);
  renders.current += 1;
  console.log('render Row', item.text);

  return (
    <li style={{ display: 'flex', gap: 8, padding: '4px 0', alignItems: 'center' }}>
      <input type="checkbox" checked={item.done} onChange={() => onToggle(item.id)} />
      <span style={{ flex: 1 }}>{item.text}</span>
      <small style={{ color: '#94a3b8' }}>рендеров: {renders.current}</small>
    </li>
  );
}
const MemoRow = memo(Row);

function MemoListDemo() {
  const [items, setItems] = useState(() =>
    Array.from({ length: 5 }, (_, i) => ({ id: i + 1, text: `Элемент ${i + 1}`, done: false }))
  );
  const [ticks, setTicks] = useState(0);
  const [withMemo, setWithMemo] = useState(true);

  // useCallback: стабильная ссылка, иначе memo не сработает (каждый рендер — новая функция)
  const handleToggle = useCallback((id) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, done: !i.done } : i)));
  }, []);

  const RowComponent = withMemo ? MemoRow : Row;

  return (
    <div>
      <label style={{ display: 'block', marginBottom: 8 }}>
        <input type="checkbox" checked={withMemo} onChange={(e) => setWithMemo(e.target.checked)} /> использовать React.memo
        <small style={{ color: '#94a3b8' }}> (при переключении счётчики сбрасываются)</small>
      </label>

      <button onClick={() => setTicks((t) => t + 1)}>Лишний рендер родителя ({ticks})</button>
      <p style={{ fontSize: 13, color: '#64748b' }}>
        Нажмите кнопку выше и отметьте один элемент. С memo растёт счётчик только у изменённой строки,
        без memo — у всех. (В dev StrictMode считает рендер дважды — смотрите на прирост.)
      </p>

      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {items.map((item) => <RowComponent key={item.id} item={item} onToggle={handleToggle} />)}
      </ul>
    </div>
  );
}

export default MemoListDemo;
