import React, { useEffect, useState } from "react";
import { Container, Row, Col, Table, Button, Form, Modal } from "react-bootstrap";

export default function ManageCategoriesProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [newCategory, setNewCategory] = useState("");

  // Fetch products
useEffect(() => {
  const fetchData = async () => {
    try {
      const [productRes, categoryRes] = await Promise.all([
        fetch("http://localhost:8013/product"),
        fetch("http://localhost:8013/categories")
      ]);

      const productsData = await productRes.json();
      const categoriesData = await categoryRes.json();

      setProducts(productsData);
      setCategories(categoriesData.map(c => c.name));
      if (categoriesData.length > 0) setSelectedCategory(categoriesData[0].name);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  fetchData();
}, []);

  // Filter products by selected category
  const filteredProducts = products.filter(
    (p) => p.category === selectedCategory
  );

  // Delete product
const deleteProduct = async (id) => {
  if (!window.confirm("Are you sure you want to delete this product?")) return;

  try {
    const res = await fetch(`http://localhost:8013/product/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setProducts(products.filter(p => p.id !== id));
    }
  } catch (error) {
    console.error("Error deleting product:", error);
  }
};

  // Add new category
const addCategory = async () => {
  if (!newCategory.trim()) return;

  try {
    const res = await fetch("http://localhost:8013/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newCategory }),
    });

    const data = await res.json();
    setCategories([...categories, data.name]);
    setSelectedCategory(data.name);
    setNewCategory("");
    setShowAddCategory(false);
  } catch (error) {
    console.error("Error adding category:", error);
  }
};


  return (
    <Container className="mt-4">
      <Row className="mb-3">
        <Col md={4}>
          <Form.Select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((c, index) => (
              <option key={index} value={c}>
                {c}
              </option>
            ))}
          </Form.Select>
        </Col>
        <Col md={2}>
          <Button onClick={() => setShowAddCategory(true)}>Add Category</Button>
        </Col>
      </Row>

      <Table striped bordered hover responsive className="text-center">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price (₹)</th>
            <th>Stock</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredProducts.length > 0 ? (
            filteredProducts.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.price}</td>
                <td>{p.stock}</td>
                <td>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => deleteProduct(p.id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No products in this category.</td>
            </tr>
          )}
        </tbody>
      </Table>

      {/* Modal to add category */}
      <Modal show={showAddCategory} onHide={() => setShowAddCategory(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Category</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Control
            type="text"
            placeholder="Category Name"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowAddCategory(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={addCategory}>
            Add
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
