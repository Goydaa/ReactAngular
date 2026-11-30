import { createContext, useMemo, useReducer } from 'react';

export const CartContext = createContext(null);

// Упражнение 3 (ч.9): корзина — Context + useReducer.
// items: [{ id, name, price, qty }]
function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.find((i) => i.id === action.payload.id);
      return existing
        ? state.map((i) => (i.id === existing.id ? { ...i, qty: i.qty + 1 } : i))
        : [...state, { ...action.payload, qty: 1 }];
    }
    case 'INC':
      return state.map((i) => (i.id === action.payload ? { ...i, qty: i.qty + 1 } : i));
    case 'DEC':
      // уменьшаем; если стало 0 — убираем товар
      return state
        .map((i) => (i.id === action.payload ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0);
    case 'REMOVE':
      return state.filter((i) => i.id !== action.payload);
    case 'CLEAR':
      return [];
    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, []);

  // Производные данные считаем, а не храним
  const value = useMemo(
    () => ({
      items,
      dispatch,
      total: items.reduce((sum, i) => sum + i.price * i.qty, 0),
      count: items.reduce((sum, i) => sum + i.qty, 0),
    }),
    [items]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
