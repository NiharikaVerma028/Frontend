import React, { useEffect, useState } from "react";
import { Table, Form, Container, Button, Spinner } from "react-bootstrap";

export default function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch orders from JSON Server
  const fetchOrders = async () => {
    try {
      const res = await fetch("http://localhost:8013/orders");
      const data = await res.json();
      setOrders(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching orders:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Update order status
  const updateStatus = async (id, status) => {
    try {
      const res = await fetch(`http://localhost:8013/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setOrders((prev) =>
          prev.map((o) => (o.id === id ? { ...o, status } : o))
        );
      }
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  // Delete order
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this order?")) return;

    try {
      const res = await fetch(`http://localhost:8013/orders/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setOrders((prev) => prev.filter((o) => o.id !== id));
      }
    } catch (error) {
      console.error("Error deleting order:", error);
    }
  };

  // Helper: row background color based on status
  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "#fff3cd"; // yellow
      case "shipped":
        return "#cce5ff"; // blue
      case "delivered":
        return "#d4edda"; // green
      default:
        return "white";
    }
  };

  return (
    <Container className="mt-4">
      <h3 className="mb-3">Manage Orders</h3>

      {loading ? (
        <div className="text-center">
          <Spinner animation="border" variant="primary" />
          <p>Loading orders...</p>
        </div>
      ) : orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <Table striped bordered hover responsive>
          <thead className="table-dark text-center">
            <tr>
              <th>ID</th>
              <th>User</th>
              <th>Products</th>
              <th>Total (₹)</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} style={{ backgroundColor: getStatusColor(order.status) }}>
                <td className="text-center">{order.id}</td>
                <td className="text-center">{order.user}</td>
                <td className="text-center">
                  {order.products
                    ? order.products.map((p) => p.name).join(", ")
                    : "N/A"}
                </td>
                <td className="text-center">{order.total}</td>
                <td className="text-center">
                  <Form.Select
                    value={order.status}
                    onChange={(e) => updateStatus(order.id, e.target.value)}
                  >
                    <option value="pending">Pending</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                  </Form.Select>
                </td>
                <td className="text-center">
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(order.id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
}
