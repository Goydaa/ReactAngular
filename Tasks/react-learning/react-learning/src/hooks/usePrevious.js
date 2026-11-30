import { useEffect, useRef } from 'react';

// Возвращает значение из ПРЕДЫДУЩЕГО рендера.
export function usePrevious(value) {
  const ref = useRef();
  useEffect(() => {
    ref.current = value; // обновляем ПОСЛЕ рендера
  }, [value]);
  return ref.current;   // во время рендера тут ещё старое значение
}
