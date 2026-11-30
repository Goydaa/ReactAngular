import { Link } from 'react-router-dom';

// Упражнение 2 (ч.8): хлебные крошки.
// items: [{ label, to? }] — у последней крошки to не нужен (текущая страница).
function Breadcrumbs({ items }) {
  return (
    <nav aria-label="breadcrumb" style={{ fontSize: 14, color: '#64748b', marginBottom: 12 }}>
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <span key={item.label}>
            {i > 0 && ' / '}
            {isLast || !item.to ? <b style={{ color: '#1e293b' }}>{item.label}</b> : <Link to={item.to}>{item.label}</Link>}
          </span>
        );
      })}
    </nav>
  );
}

export default Breadcrumbs;
