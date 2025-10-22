import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItem, setCartItem] = useState([]);

  const addToCart = (product) => {
    const exist = cartItem.find((item) => item.code === product.code);
    if (exist) {
      setCartItem((prev) =>
        prev.map((item) =>
          item.code === product.code
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
      alert(`${product.product_name} quantity increased!`);
    } else {
      setCartItem([...cartItem, { ...product, quantity: 1 }]);
      alert(`${product.product_name} added to cart!`);
    }
  };

  const removeFromCart = (product) => {
    setCartItem((prev) => prev.filter((item) => item.code !== product.code));
  };

  const decreaseQuantity = (product) => {
    setCartItem((prev) =>
      prev
        .map((item) =>
          item.code === product.code
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => {
    setCartItem([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItem,
        addToCart,
        decreaseQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
