import { useCart } from '../hooks';

const products = [
  { id: 1, name: 'Книга', price: 500 },
  { id: 2, name: 'Кружка', price: 300 },
  { id: 3, name: 'Блокнот', price: 150 },
];

function CartDemo() {
  const { items, dispatch, total, count } = useCart();

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
        {products.map((p) => (
          <button key={p.id} onClick={() => dispatch({ type: 'ADD', payload: p })}>
            + {p.name} ({p.price} ₽)
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <p style={{ color: '#999' }}>Корзина пуста 🛒</p>
      ) : (
        <>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {items.map((i) => (
              <li key={i.id} style={{ display: 'flex', gap: 8, alignItems: 'center', padding: '6px 0', borderBottom: '1px solid #eee' }}>
                <span style={{ flex: 1 }}>{i.name} — {i.price} ₽</span>
                <button onClick={() => dispatch({ type: 'DEC', payload: i.id })}>−</button>
                <b>{i.qty}</b>
                <button onClick={() => dispatch({ type: 'INC', payload: i.id })}>+</button>
                <span style={{ width: 70, textAlign: 'right' }}>{i.price * i.qty} ₽</span>
                <button onClick={() => dispatch({ type: 'REMOVE', payload: i.id })} style={{ color: '#ef4444' }}>✕</button>
              </li>
            ))}
          </ul>
          <p style={{ fontWeight: 'bold' }}>Товаров: {count} · Итого: {total} ₽</p>
          <button onClick={() => dispatch({ type: 'CLEAR' })}>Очистить корзину</button>
        </>
      )}
    </div>
  );
}

export default CartDemo;
