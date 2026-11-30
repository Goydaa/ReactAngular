// Универсальный набор кнопок-фильтров. Используется и для статуса, и для приоритета.
//   options — [{ key, label, count }]
//   current — ключ активного фильтра
//   onChange — колбэк смены фильтра
//   title — необязательная подпись слева
function Filters({ options, current, onChange, title }) {
  return (
    <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      {title && <span style={{ fontSize: 13, color: '#64748b', minWidth: 80 }}>{title}</span>}

      {options.map((option) => {
        const isActive = option.key === current;
        return (
          <button
            key={option.key}
            onClick={() => onChange(option.key)}
            style={{
              padding: '8px 14px',
              border: '1px solid #ddd',
              borderRadius: 8,
              background: isActive ? '#3b82f6' : 'white',
              color: isActive ? 'white' : '#374151',
              cursor: 'pointer',
              fontWeight: 500,
            }}
          >
            {option.label} ({option.count})
          </button>
        );
      })}
    </div>
  );
}

export default Filters;
