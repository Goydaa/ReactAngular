// Задание 1.3: отдельный компонент пустого состояния.
// title обязателен и только string: <EmptyState title={42} /> — ошибка TS.
interface EmptyStateProps {
  title: string;
  hint?: string;
}

export default function EmptyState({ title, hint }: EmptyStateProps) {
  return (
    <div style={{ textAlign: 'center', padding: 40, color: '#64748b' }}>
      <p style={{ fontSize: 18, margin: 0 }}>{title}</p>
      {hint && <p style={{ fontSize: 14, margin: '8px 0 0' }}>{hint}</p>}
    </div>
  );
}
