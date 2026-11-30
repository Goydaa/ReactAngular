import { useRef, useState } from 'react';

// Упражнение 4 (ч.6): файловый инпут через useRef.
// Сам <input type="file"> скрыт; красивая кнопка вызывает ref.current.click().
// Файловый инпут всегда неуправляемый (uncontrolled): значение нельзя задать через value.
function FileInput() {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);

  function handleChange(e) {
    setFile(e.target.files[0] ?? null);
  }

  function handleClear() {
    inputRef.current.value = ''; // сбрасываем DOM-значение
    setFile(null);
  }

  return (
    <div>
      <input ref={inputRef} type="file" onChange={handleChange} style={{ display: 'none' }} />

      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
        <button type="button" onClick={() => inputRef.current.click()} style={{ padding: '8px 14px', cursor: 'pointer' }}>
          📎 Выбрать файл
        </button>
        {file && (
          <button type="button" onClick={handleClear} style={{ padding: '8px 14px', cursor: 'pointer' }}>
            Убрать
          </button>
        )}
      </div>

      <p style={{ color: file ? '#1e293b' : '#999' }}>
        {file ? `Выбран: ${file.name} (${(file.size / 1024).toFixed(1)} КБ)` : 'Файл не выбран'}
      </p>
    </div>
  );
}

export default FileInput;
