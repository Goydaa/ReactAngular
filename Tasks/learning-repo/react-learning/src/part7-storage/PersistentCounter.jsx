import { useLocalStorage } from '../hooks/useLocalStorage';

// Упражнение 1 (ч.7): счётчик не сбрасывается после перезагрузки.
function PersistentCounter() {
  const [count, setCount] = useLocalStorage('counter-demo', 0);

  return (
    <div>
      <p style={{ fontSize: 32, fontWeight: 'bold', margin: '0 0 12px' }}>{count}</p>
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={() => setCount((c) => c - 1)}>−1</button>
        <button onClick={() => setCount((c) => c + 1)}>+1</button>
      </div>
      <p style={{ color: '#64748b', fontSize: 13 }}>Обновите страницу (F5) — значение останется.</p>
    </div>
  );
}

export default PersistentCounter;
