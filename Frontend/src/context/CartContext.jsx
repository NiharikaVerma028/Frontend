import React, { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Fetch cart items from JSON server
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const res = await fetch("http://localhost:8013/cart");
        const data = await res.json();
        setCartItems(data);
      } catch (error) {
        console.error("Error fetching cart:", error);
      }
    };
    fetchCart();
  }, []);

  // Add to cart
  const addToCart = async (product) => {
    const existing = cartItems.find((item) => item.id === product.id);

    if (existing) {
      updateQuantity(product.id, existing.quantity + product.quantity);
    } else {
      try {
        const res = await fetch("http://localhost:8013/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(product),
        });
        if (!res.ok) throw new Error("Failed to add item to cart");

        const newItem = await res.json();
        setCartItems([...cartItems, newItem]);
      } catch (error) {
        console.error(error);
      }
    }
  };

  // Remove from cart
  const removeFromCart = async (id) => {
    try {
      await fetch(`http://localhost:8013/cart/${id}`, { method: "DELETE" });
      setCartItems(cartItems.filter((item) => item.id !== id));
    } catch (error) {
      console.error("Error removing from cart:", error);
    }
  };

  // Update quantity
  const updateQuantity = async (id, quantity) => {
    const item = cartItems.find((i) => i.id === id);
    if (!item) return;

    const updatedItem = { ...item, quantity };
    try {
      await fetch(`http://localhost:8013/cart/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity }),
      });

      setCartItems(cartItems.map((i) => (i.id === id ? updatedItem : i)));
    } catch (error) {
      console.error("Error updating quantity:", error);
    }
  };

  // Clear cart
  const clearCart = async () => {
    try {
      await Promise.all(cartItems.map((item) =>
        fetch(`http://localhost:8013/cart/${item.id}`, { method: "DELETE" })
      ));
      setCartItems([]);
    } catch (error) {
      console.error("Error clearing cart:", error);
    }
  };

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};
