import { useEffect, useState } from 'react';

/**
 * Синхронизирует состояние React с localStorage.
 * Ленивая инициализация: читаем хранилище ОДИН раз, до первого рендера.
 * @returns {[any, Function]} как у useState
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved !== null) return JSON.parse(saved);
    } catch (error) {
      console.warn(`useLocalStorage: не удалось прочитать "${key}"`, error);
    }
    return typeof initialValue === 'function' ? initialValue() : initialValue;
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`useLocalStorage: не удалось сохранить "${key}"`, error);
    }
  }, [key, value]);

  return [value, setValue];
}
