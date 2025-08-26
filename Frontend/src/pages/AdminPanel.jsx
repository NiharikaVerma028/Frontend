import React, { useState } from "react";
import { Container, ButtonGroup, Button } from "react-bootstrap";
import ManageProducts from "./Admin/ManageProducts";
import ManageUsers from "./Admin/ManageUsers";
import ManageOrders from "./Admin/ManageOrders";
import ManageCategories from "./Admin/ManageCategories";

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState("products");

  const renderContent = () => {
    switch (activeTab) {
      case "products":
        return <ManageProducts />;
      case "users":
        return <ManageUsers />;
      case "orders":
        return <ManageOrders />;
      case "categories":
        return <ManageCategories />;
      default:
        return <ManageProducts />;
    }
  };

  return (
    <Container className="my-4">
      <h2 className="mb-4 text-center">Admin Dashboard</h2>

      <ButtonGroup className="mb-4 d-flex justify-content-center flex-wrap">
        <Button
          variant={activeTab === "products" ? "primary" : "outline-primary"}
          onClick={() => setActiveTab("products")}
        >
          Manage Products
        </Button>
        <Button
          variant={activeTab === "users" ? "primary" : "outline-primary"}
          onClick={() => setActiveTab("users")}
        >
          Manage Users
        </Button>
        <Button
          variant={activeTab === "orders" ? "primary" : "outline-primary"}
          onClick={() => setActiveTab("orders")}
        >
          Manage Orders
        </Button>
        <Button
          variant={activeTab === "categories" ? "primary" : "outline-primary"}
          onClick={() => setActiveTab("categories")}
        >
          Manage Categories
        </Button>
      </ButtonGroup>

      <div className="admin-content">{renderContent()}</div>
    </Container>
  );
}
