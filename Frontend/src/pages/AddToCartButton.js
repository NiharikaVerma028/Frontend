import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Button } from "react-bootstrap";

export default function AddToCartButton({ product, quantity = 1 }) {
  const { addToCart } = useContext(CartContext);

  const handleAdd = async () => {
   
    addToCart({ ...product, quantity });

    try {
      
      const res = await fetch("http://localhost:8013/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...product, quantity }),
      });

      if (!res.ok) {
        throw new Error("Failed to add product to cart in database");
      }

      console.log("Product added to cart in database successfully!");
    } catch (error) {
      console.error("Error adding to cart in database:", error);
    }
  };

  return (
    <Button variant="success" size="sm" onClick={handleAdd}>
      Add to Cart
    </Button>
  );
}
