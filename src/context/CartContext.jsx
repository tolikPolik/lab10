import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { products } from "../api/products";
const CartContext = createContext(null);
export const STORAGE_KEY = "tihiy-sad-cart-v1";
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(data)) return [];
    const seen = new Set();
    return data
      .filter((x) => {
        if (
          !x ||
          !products.some((p) => p.id === x.productId && p.inStock) ||
          seen.has(x.productId) ||
          !Number.isInteger(x.quantity) ||
          x.quantity < 1 ||
          x.quantity > 99
        )
          return false;
        seen.add(x.productId);
        return true;
      })
      .map((x) => ({ productId: x.productId, quantity: x.quantity }));
  } catch {
    return [];
  }
}
export function CartProvider({ children }) {
  const [positions, setPositions] = useState(() => load());
  const [storageError, setStorageError] = useState("");
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(positions));
      setStorageError("");
    } catch {
      setStorageError(
        "Браузер не разрешил сохранить корзину. Она доступна до закрытия страницы.",
      );
    }
  }, [positions]);
  const value = useMemo(
    () => ({
      items: positions.map((x) => ({
        ...products.find((p) => p.id === x.productId),
        ...x,
      })),
      storageError,
      add(product) {
        if (!product.inStock) return;
        setPositions((old) => {
          const exists = old.find((x) => x.productId === product.id);
          return exists
            ? old.map((x) =>
                x.productId === product.id
                  ? { ...x, quantity: Math.min(99, x.quantity + 1) }
                  : x,
              )
            : [...old, { productId: product.id, quantity: 1 }];
        });
      },
      change(id, quantity) {
        if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99)
          return;
        setPositions((old) =>
          old.map((x) => (x.productId === id ? { ...x, quantity } : x)),
        );
      },
      remove(id) {
        setPositions((old) => old.filter((x) => x.productId !== id));
      },
      clear() {
        setPositions([]);
      },
    }),
    [positions, storageError],
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart() {
  const value = useContext(CartContext);
  if (!value)
    throw new Error("useCart должен использоваться внутри CartProvider");
  return value;
}
