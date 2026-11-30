import { useState } from 'react';
import { usePrevious } from '../hooks/usePrevious';

// Упражнение 2 (ч.10): usePrevious
function PreviousDemo() {
  const [count, setCount] = useState(0);
  const previous = usePrevious(count);

  return (
    <div>
      <p style={{ fontSize: 18 }}>Сейчас: <b>{count}</b> · Было: <b>{previous ?? '—'}</b></p>
      <button onClick={() => setCount((c) => c + 1)}>+1</button>{' '}
      <button onClick={() => setCount((c) => c - 1)}>−1</button>
    </div>
  );
}

export default PreviousDemo;
