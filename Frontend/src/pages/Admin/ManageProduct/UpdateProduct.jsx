import React, { useState } from "react";
import { Form, Button, Card, Container } from "react-bootstrap";

export default function UpdateProduct({ product, onClose, onUpdated }) {
  const [name, setName] = useState(product.name);
  const [category, setCategory] = useState(product.category);
  const [price, setPrice] = useState(product.price);
  const [image, setImage] = useState(product.image);
  const [description, setDescription] = useState(product.description);
  const [rating, setRating] = useState(product.rating);
  const [stock, setStock] = useState(product.stock);

const handleUpdate = async () => {
  if (!name || !category || !price || !description || !stock) {
    alert("Please fill all required fields");
    return;
  }

  // Only send changed fields
  const updatedFields = {};
  if (name !== product.name) updatedFields.name = name;
  if (category !== product.category) updatedFields.category = category;
  if (Number(price) !== Number(product.price)) updatedFields.price = Number(price);
  if (image !== product.image) updatedFields.image = image;
  if (description !== product.description) updatedFields.description = description;
  if (Number(rating) !== Number(product.rating)) updatedFields.rating = Number(rating);
  if (Number(stock) !== Number(product.stock)) updatedFields.stock = Number(stock);

  if (Object.keys(updatedFields).length === 0) {
    alert("No changes to update!");
    return;
  }

  try {
    const res = await fetch(`http://localhost:8013/product/${product.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedFields),
    });

    if (!res.ok) throw new Error("Network response was not ok");

    const updatedProduct = await res.json();
    alert("Product updated successfully!");
    onUpdated(updatedProduct); // update parent state
  } catch (err) {
    console.error(err);
    alert("Failed to update product");
  }
};


  return (
    <Container className="mt-4">
      <Card className="p-4 shadow-lg">
        <h3 className="mb-3 text-center">Update Product</h3>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control value={name} onChange={(e) => setName(e.target.value)} required />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Category</Form.Label>
            <Form.Control value={category} onChange={(e) => setCategory(e.target.value)} required />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Price</Form.Label>
            <Form.Control type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} required />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Image URL</Form.Label>
            <Form.Control value={image} onChange={(e) => setImage(e.target.value)} />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control value={description} onChange={(e) => setDescription(e.target.value)} required />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Rating</Form.Label>
            <Form.Control type="number" step="0.1" value={rating} onChange={(e) => setRating(e.target.value)} />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Stock</Form.Label>
            <Form.Control type="number" value={stock} onChange={(e) => setStock(e.target.value)} required />
          </Form.Group>

          <div className="text-center">
            <Button variant="success" className="me-2" onClick={handleUpdate}>
              Update
            </Button>
            <Button variant="secondary" onClick={onClose}>
              Cancel
            </Button>
          </div>
        </Form>
      </Card>
    </Container>
  );
}
