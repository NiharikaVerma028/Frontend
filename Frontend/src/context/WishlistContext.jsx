import React, { createContext, useState, useEffect } from "react";

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);

  // Simulating logged-in user (you can replace this with real auth)
  const currentUser = JSON.parse(localStorage.getItem("currentUser")) || {
    email: localStorage.getItem("userEmail")
  };

  // ✅ Fetch wishlist for current user only
  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const res = await fetch(
          `http://localhost:8013/wishlist?userEmail=${currentUser.email}`
        );
        const data = await res.json();
        setWishlist(data);
      } catch (err) {
        console.error("Error fetching wishlist:", err);
      }
    };
    fetchWishlist();
  }, [currentUser.email]);

  // ✅ Add item to wishlist (with userEmail)
  const addToWishlist = async (product) => {
    // avoid duplicate entries for same user + product
    if (!wishlist.find((item) => item.productId === product.id)) {
      const newItem = {
        ...product,
        productId: product.id,
        userId: currentUser.id,
        userEmail: currentUser.email, // 👈 store email
      };

      try {
        const res = await fetch("http://localhost:8013/wishlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newItem),
        });
        const savedItem = await res.json();
        setWishlist((prev) => [...prev, savedItem]);
      } catch (err) {
        console.error("Error adding to wishlist:", err);
      }
    }
  };

  // ✅ Remove only this user’s wishlist item
  const removeFromWishlist = async (id) => {
    try {
      await fetch(`http://localhost:8013/wishlist/${id}`, { method: "DELETE" });
      setWishlist((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error("Error removing from wishlist:", err);
    }
  };

  return (
    <WishlistContext.Provider
      value={{ wishlist, addToWishlist, removeFromWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
};
