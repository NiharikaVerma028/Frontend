import React, { useState } from "react";
import { Container, Button } from "react-bootstrap";
import AddProduct from "./ManageProduct/AddProduct";
import ListProduct from "./ManageProduct/ListProduct";
import UpdateProduct from "./ManageProduct/UpdateProduct"; // Import update component

export default function ProductManager() {
  const [activeComponent, setActiveComponent] = useState("list"); // default
  const [editingProduct, setEditingProduct] = useState(null); // state for editing

  

  return (
    <>
      <Container className="mt-4">
        <div className="d-flex gap-3 mb-3">
          <Button variant="primary" onClick={() => {setActiveComponent("add"); setEditingProduct(null);}}>
            Add Product
          </Button>
          <Button variant="success" onClick={() => {setActiveComponent("list"); setEditingProduct(null);}}>
            Product List
          </Button>
        </div>

        {/* Conditional Rendering */}
        {activeComponent === "add" && <AddProduct />}
        {activeComponent === "list" && (
          <ListProduct />
        )}
        {/* {activeComponent === "update" && editingProduct && (
          <UpdateProduct product={editingProduct} />
        )} */}
      </Container>
    </>
  );
}
