import React, { useState } from "react";
import { Form, Button, Card, Container } from "react-bootstrap";

export default function AddProduct() {
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    image: "",
    description: "",
    rating: "",
    stock: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();

    if (!form.name || !form.category || !form.price || !form.description || !form.stock) {
      alert("Please fill all required fields");
      return;
    }

    try {
      const res = await fetch("http://localhost:8013/product", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        alert("Product Added Successfully!");
        setForm({
          name: "",
          category: "",
          price: "",
          image: "",
          description: "",
          rating: "",
          stock: "",
        });
      } else {
        alert("Failed to add product");
      }
    } catch (error) {
      console.error("Error adding product:", error);
      alert("Something went wrong!");
    }
  };
  return (
    <Container className="mt-4">
      <Card className="p-4 shadow-lg">
        <h3 className="mb-3 text-center">Add Product</h3>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control name="name" value={form.name} onChange={handleChange} required />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Category</Form.Label>
            <Form.Control name="category" value={form.category} onChange={handleChange} required />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Price</Form.Label>
            <Form.Control type="number" step="0.01" name="price" value={form.price} onChange={handleChange} required />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Image URL</Form.Label>
            <Form.Control name="image" value={form.image} onChange={handleChange} />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control name="description" value={form.description} onChange={handleChange} required />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Rating</Form.Label>
            <Form.Control type="number" step="0.1" name="rating" value={form.rating} onChange={handleChange} />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Stock</Form.Label>
            <Form.Control type="number" name="stock" value={form.stock} onChange={handleChange} required />
          </Form.Group>

          <div className="text-center">
            <Button variant="primary" onClick={handleAddProduct}>
             Add Product
            </Button>
          </div>
        </Form>
      </Card>
    </Container>
  );
}
