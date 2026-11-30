// Задание 4: добавлен пропс icon — отображается перед значением.
//   label — подпись, value — значение, color — фон, icon — эмодзи (необязателен)
function StatCard({ label, value, color = '#f0f0f0', icon }) {
  return (
    <div
      style={{
        background: color,
        padding: '16px 20px',
        borderRadius: '10px',
        textAlign: 'center',
        flex: 1,
        minWidth: 140,
      }}
    >
      <div style={{ fontSize: '24px', fontWeight: 'bold' }}>
        {/* Если иконка передана — показываем её перед значением */}
        {icon && <span style={{ marginRight: 8 }}>{icon}</span>}
        {value}
      </div>
      <div style={{ fontSize: '13px', color: '#555', marginTop: 4 }}>{label}</div>
    </div>
  );
}

export default StatCard;
