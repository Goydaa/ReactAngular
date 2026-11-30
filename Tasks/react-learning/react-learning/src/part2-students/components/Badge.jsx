// Задание 2: универсальный бейдж.
// Обязательные пропсы: text, color (цвет фона).
// Необязательные: textColor, radius, fontSize — со значениями по умолчанию.
function Badge({
  text,
  color = '#6366f1',
  textColor = 'white',
  radius = '20px',
  fontSize = '12px',
}) {
  return (
    <span
      style={{
        background: color,
        color: textColor,
        padding: '3px 10px',
        borderRadius: radius,
        fontSize,
        fontWeight: 'bold',
        whiteSpace: 'nowrap',
        display: 'inline-block',
      }}
    >
      {text}
    </span>
  );
}

export default Badge;
