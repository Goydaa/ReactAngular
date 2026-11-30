// Панель: поиск (упр. 7), сортировка (упр. 6) и массовые операции (упр. 10).
function Toolbar({
  search, onSearchChange,
  sortBy, onToggleSort,
  onMarkAll, onDeleteDone, onClearAll,
  hasActive, hasDone, hasTodos,
}) {
  const btn = { padding: '8px 12px', border: '1px solid #ddd', borderRadius: 8, background: 'white', cursor: 'pointer' };

  return (
    <div style={{ marginBottom: 16 }}>
      {/* Поиск: controlled input */}
      <input
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="🔍 Поиск по задачам..."
        style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #ddd', marginBottom: 10 }}
      />

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button onClick={onToggleSort} style={btn}>
          Сортировка: {sortBy === 'alpha' ? 'по алфавиту 🔤' : 'по дате добавления 🕒'}
        </button>

        <button onClick={onMarkAll} disabled={!hasActive} style={btn}>
          ✅ Отметить все
        </button>
        <button onClick={onDeleteDone} disabled={!hasDone} style={btn}>
          🧹 Удалить выполненные
        </button>
        <button onClick={onClearAll} disabled={!hasTodos} style={{ ...btn, color: '#ef4444' }}>
          🗑️ Очистить всё
        </button>
      </div>
    </div>
  );
}

export default Toolbar;
