import React, { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import UpdateProduct from "./UpdateProduct";

export default function ListProduct() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null); // for editing
  const [showUpdate, setShowUpdate] = useState(false);


  const fetchProducts = async () => {
const res = await fetch(`http://localhost:8013/product`);
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);


  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
await fetch(`http://localhost:8013/product/:${id}`, { method: "DELETE" });
      setProducts(products.filter((p) => p.id !== id));
    }
  };


  const handleEdit = (product) => {
    setSelectedProduct(product);
    setShowUpdate(true);
  };

  return (
    <div className="container mt-4">
      {!showUpdate ? (
        <>
          <h3 className="mb-3">Product List</h3>
          <table className="table table-bordered table-striped text-center">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Image</th>
                <th>Description</th>
                <th>Rating</th>
                <th>Stock</th>
                <th>Edit</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {products.length > 0 ? (
                products.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>{p.name}</td>
                    <td>{p.category}</td>
                    <td>₹{p.price}</td>
                    <td>
                      <img
                        src={p.image}
                        alt={p.name}
                        width="60"
                        height="60"
                        className="img-thumbnail"
                      />
                    </td>
                    <td>{p.description}</td>
                    <td>{p.rating}</td>
                    <td>{p.stock}</td>
                    <td>
                      <Button
                        variant="warning"
                        size="sm"
                        onClick={() => handleEdit(p)}
                      >
                        Edit
                      </Button>
                    </td>
                    <td>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDelete(p.id)}
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="10">No products available</td>
                </tr>
              )}
            </tbody>
          </table>
        </>
      ) : (
        // Show UpdateProduct component when editing
        <UpdateProduct
          product={selectedProduct}
          onClose={() => setShowUpdate(false)}
          onUpdated={(updatedProduct) => {
            // Merge updated fields with original product
            setProducts(
              products.map((p) =>
                p.id === updatedProduct.id ? { ...p, ...updatedProduct } : p
              )
            );
            setShowUpdate(false);
          }}
        />
      )}
    </div>
  );
}
