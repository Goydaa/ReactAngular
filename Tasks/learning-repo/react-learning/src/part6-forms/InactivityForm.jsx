import { useCallback, useEffect, useRef, useState } from 'react';

// Упражнение 5 (ч.6): подсказка «Всё ещё с нами?» после 30 с бездействия.
// useRef хранит id таймера: он не должен вызывать ререндер при изменении.
// useEffect: запускает таймер при монтировании и чистит его при размонтировании.
const INACTIVITY_MS = 30_000;

function InactivityForm() {
  const [comment, setComment] = useState('');
  const [showHint, setShowHint] = useState(false);
  const timerRef = useRef(null);

  // Сбросить таймер и запустить заново. useCallback — чтобы функция была стабильной
  // и её можно было безопасно указать в зависимостях эффекта.
  const resetTimer = useCallback(() => {
    clearTimeout(timerRef.current);
    setShowHint(false);
    timerRef.current = setTimeout(() => setShowHint(true), INACTIVITY_MS);
  }, []);

  useEffect(() => {
    resetTimer(); // запуск при монтировании
    return () => clearTimeout(timerRef.current); // cleanup: иначе таймер сработает после размонтирования
  }, [resetTimer]);

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); setComment(''); resetTimer(); }}
      // События всплывают: ловим любую активность внутри формы
      onChange={resetTimer}
      onClick={resetTimer}
      onKeyDown={resetTimer}
      style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 360 }}
    >
      <textarea
        rows={3}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Начните писать и ничего не трогайте 30 секунд..."
        style={{ padding: 10 }}
      />
      <button type="submit" style={{ padding: 10, cursor: 'pointer' }}>Отправить</button>

      {showHint && (
        <p style={{ background: '#fef3c7', padding: 10, borderRadius: 8, margin: 0 }}>
          👋 Всё ещё с нами? Нажмите любую клавишу, чтобы продолжить.
        </p>
      )}
    </form>
  );
}

export default InactivityForm;
