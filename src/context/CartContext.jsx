import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Helper to parse price strings like "2,500" or "2.500,50" into numbers
  const parsePrice = (raw) => {
    if (raw == null) return 0;
    if (typeof raw === "number") return raw;
    // Normalize: remove currency symbols and any characters except digits, dot, comma and minus
    const s = String(raw).trim();
    const normalized = s.replace(/[^0-9.,-]+/g, "");

    // If contains both dot and comma, assume dot thousands, comma decimal: "2.500,50"
    if (normalized.includes(".") && normalized.includes(",")) {
      return Number(normalized.replace(/\./g, "").replace(/,/g, "."));
    }

    // If only comma and there are 3 digits after comma, assume comma thousands: "2,500"
    if (normalized.includes(",") && normalized.split(",")[1].length === 3) {
      return Number(normalized.replace(/,/g, ""));
    }

    // If only comma (decimal), replace with dot
    if (normalized.includes(",")) {
      return Number(normalized.replace(/,/g, "."));
    }

    // Fallback: parse cleaned string
    const cleaned = normalized.replace(/[^0-9.-]+/g, "");
    return Number(cleaned);
  };

  const addItem = (item, quantity) => {
    const exists = cart.find((prod) => prod.id === item.id);

    // ensure price stored in cart is a number
    const numericPrice = parsePrice(item.price);

    if (exists) {
      setCart(
        cart.map((prod) =>
          prod.id === item.id
            ? { ...prod, quantity: prod.quantity + quantity }
            : prod
        )
      );
    } else {
      setCart([...cart, { ...item, price: numericPrice, quantity }]);
    }
  };

  const removeItem = (id) => {
    setCart(cart.filter((prod) => prod.id !== id));
  };

  const clearCart = () => setCart([]);

  const totalQuantity = cart.reduce((acc, prod) => acc + prod.quantity, 0);
  const totalPrice = cart.reduce(
    (acc, prod) => acc + prod.price * prod.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        removeItem,
        clearCart,
        totalQuantity,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
