import { getDualPrice, getDualTotals } from "@/lib/pricing";
import { useProducts } from "@/hooks/useProducts";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface CartItem {
  id: string;
  name: string;
  description?: string;
  price: number;
  priceUsd: number | null;
  imageUrl: string;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Omit<CartItem, "quantity">) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totals: { MN: number; USD: number | null };
  pricesReady: boolean;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = "lunail-cart";

export const normalizeCartItems = (raw: unknown): CartItem[] => {
  if (!Array.isArray(raw)) return [];

  const merged = new Map<string, CartItem>();

  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;

    const maybe = entry as Partial<CartItem> & { [key: string]: unknown };
    const id = typeof maybe.id === "string" || typeof maybe.id === "number" ? String(maybe.id) : "";
    if (!id) continue;

    const name = typeof maybe.name === "string" ? maybe.name : "";
    const imageUrl = typeof maybe.imageUrl === "string" ? maybe.imageUrl : "";
    const price = typeof maybe.price === "number" ? maybe.price : Number(maybe.price);
    const priceUsd = maybe.priceUsd == null || !Number.isFinite(Number(maybe.priceUsd)) ? null : Number(maybe.priceUsd);
    const quantity = typeof maybe.quantity === "number" ? maybe.quantity : Number(maybe.quantity);
    const description = typeof maybe.description === "string" ? maybe.description : undefined;

    if (!name || !Number.isFinite(price)) continue;

    const safeQuantity = Number.isFinite(quantity) && quantity > 0 ? quantity : 1;

    const existing = merged.get(id);
    if (existing) {
      merged.set(id, {
        ...existing,
        quantity: existing.quantity + safeQuantity,
        description: existing.description || description,
        imageUrl: existing.imageUrl || imageUrl,
      });
      continue;
    }

    merged.set(id, {
      id,
      name,
      description,
      price,
      priceUsd,
      imageUrl,
      quantity: safeQuantity,
    });
  }

  return Array.from(merged.values());
};

const loadCartFromStorage = (): CartItem[] => {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    return stored ? normalizeCartItems(JSON.parse(stored)) : [];
  } catch {
    return [];
  }
};

const saveCartToStorage = (items: CartItem[]) => {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Storage might be full or disabled
  }
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>(() => loadCartFromStorage());
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { data: products, isLoading: productsLoading, isError: productsError } = useProducts();

  useEffect(() => {
    if (!products) return;
    setItems((previous) => {
      let changed = false;
      const updated = previous.map((item) => {
        const product = products.find((entry) => entry.id === item.id);
        if (!product) return item;
        const current = getDualPrice(product);
        const description = product.description || undefined;
        if (item.price === current.price && item.priceUsd === current.priceUsd && item.description === description) return item;
        changed = true;
        return { ...item, ...current, description };
      });
      return changed ? updated : previous;
    });
  }, [products]);

  // Persist cart to localStorage whenever it changes
  useEffect(() => {
    saveCartToStorage(items);
  }, [items]);

  const addToCart = (product: Omit<CartItem, "quantity">) => {
    const normalizedProduct: Omit<CartItem, "quantity"> = {
      ...product,
      id: String(product.id),
      price: Number(product.price),
    };

    setItems((prev) => {
      const existingItem = prev.find((item) => item.id === normalizedProduct.id);
      if (existingItem) {
        return prev.map((item) =>
          item.id === normalizedProduct.id
            ? { ...item, ...normalizedProduct, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...normalizedProduct, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totals = getDualTotals(items);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totals,
        pricesReady: !productsLoading && !productsError,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
