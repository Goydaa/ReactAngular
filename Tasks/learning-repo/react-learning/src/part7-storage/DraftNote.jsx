import { useEffect, useState } from 'react';
import { useDebounce } from '../hooks/useDebounce';

// Упражнение 3 (ч.7): черновик заметки автосохраняется через 500 мс после последнего ввода.
const KEY = 'draft-note';

function DraftNote() {
  const [text, setText] = useState(() => {
    try {
      return localStorage.getItem(KEY) ?? '';
    } catch {
      return '';
    }
  });

  // Debounce: debounced обновляется через 500 мс тишины
  const debounced = useDebounce(text, 500);

  // Пишем в localStorage ТОЛЬКО когда debounced изменился (а не на каждую букву)
  useEffect(() => {
    try {
      localStorage.setItem(KEY, debounced);
    } catch (e) {
      console.warn('Не удалось сохранить черновик', e);
    }
  }, [debounced]);

  const isSaved = text === debounced;

  return (
    <div>
      <textarea
        rows={4}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Пишите заметку, она сохранится сама..."
        style={{ width: '100%', padding: 10 }}
      />
      <p style={{ margin: '6px 0 0', fontSize: 13, color: isSaved ? '#15803d' : '#b45309' }}>
        {isSaved ? '✅ Сохранено' : '⏳ Сохраняю...'}
      </p>
    </div>
  );
}

export default DraftNote;
