import { useState } from 'react';

// Упражнение 1 (ч.3): счётчик с шагом.
function StepCounter() {
  const [count, setCount] = useState(0);
  // Инпут храним строкой: так можно стереть всё поле и ввести заново
  const [stepInput, setStepInput] = useState('1');

  // Если ввели не число — шаг считаем нулевым
  const step = Number(stepInput) || 0;

  return (
    <div>
      <p style={{ fontSize: 32, fontWeight: 'bold', margin: '0 0 12px' }}>{count}</p>

      <label style={{ display: 'block', marginBottom: 12 }}>
        Шаг:{' '}
        <input
          type="number"
          value={stepInput}
          onChange={(e) => setStepInput(e.target.value)}
          style={{ width: 80, padding: 6 }}
        />
      </label>

      <div style={{ display: 'flex', gap: 8 }}>
        {/* Функциональное обновление: новое значение зависит от старого */}
        <button onClick={() => setCount((prev) => prev - step)}>− {step}</button>
        <button onClick={() => setCount((prev) => prev + step)}>+ {step}</button>
        <button onClick={() => setCount(0)}>Сбросить</button>
      </div>
    </div>
  );
}

export default StepCounter;
