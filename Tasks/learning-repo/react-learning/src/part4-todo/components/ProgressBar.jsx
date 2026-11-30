// Упражнение 8: прогресс-бар done / total в процентах.
function ProgressBar({ done, total }) {
  // Защита от деления на ноль
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#64748b', marginBottom: 4 }}>
        <span>Прогресс: {done} из {total}</span>
        <span>{percent}%</span>
      </div>
      <div style={{ height: 10, background: '#e5e7eb', borderRadius: 999, overflow: 'hidden' }}>
        <div
          style={{
            width: `${percent}%`,
            height: '100%',
            background: percent === 100 ? '#10b981' : '#3b82f6',
            transition: 'width 0.3s',
          }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;
