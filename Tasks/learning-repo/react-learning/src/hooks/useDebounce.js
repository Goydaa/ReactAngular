import { useEffect, useState } from 'react';

// Возвращает значение, которое обновляется только через delay мс после последнего изменения.
export function useDebounce(value, delay = 500) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer); // новый ввод отменяет предыдущий таймер
  }, [value, delay]);

  return debounced;
}
