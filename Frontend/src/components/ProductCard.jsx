import React from "react";
import ProductCard from "./ProductCard";
import React, { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";
export default function ProductCatalog({ products }) {
   const { addToWishlist } = useContext(WishlistContext);
  return (
    <div className="catalog">
      <aside className="categories">
        <h4>Categories</h4>
        <ul>
          <li>Electronics</li>
          <li>Clothing</li>
          <li>Home & Kitchen</li>
          <li>Books</li>
        </ul>
      </aside>
      <div className="product-list">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
                <button onClick={() => addToWishlist(product)}>Add to Wishlist</button>

      </div>
    </div>
  );
}
