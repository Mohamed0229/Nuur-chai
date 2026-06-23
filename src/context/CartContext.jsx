import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';

const STORAGE_KEY = 'noor-chai-cart-v1';

const CartContext = createContext(null);

function loadInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      const { product, quantity = 1 } = action;
      const existing = state.find((i) => i.slug === product.slug);
      if (existing) {
        return state.map((i) =>
          i.slug === product.slug ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...state,
        {
          slug: product.slug,
          name: product.name,
          price: product.price,
          tin: product.tin,
          accent: product.accent,
          quantity,
        },
      ];
    }
    case 'remove':
      return state.filter((i) => i.slug !== action.slug);
    case 'setQty':
      return state
        .map((i) => (i.slug === action.slug ? { ...i, quantity: Math.max(0, action.quantity) } : i))
        .filter((i) => i.quantity > 0);
    case 'clear':
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, undefined, loadInitial);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items]);

  const value = useMemo(() => {
    const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const FREE_SHIP = 40;
    const shipping = subtotal === 0 || subtotal >= FREE_SHIP ? 0 : 3.95;
    const total = subtotal + shipping;
    return {
      items,
      itemCount,
      subtotal,
      shipping,
      total,
      freeShipFrom: FREE_SHIP,
      addItem: (product, quantity = 1) => dispatch({ type: 'add', product, quantity }),
      removeItem: (slug) => dispatch({ type: 'remove', slug }),
      setQty: (slug, quantity) => dispatch({ type: 'setQty', slug, quantity }),
      clear: () => dispatch({ type: 'clear' }),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}

export const formatPrice = (n) =>
  `€ ${n.toFixed(2).replace('.', ',')}`;
