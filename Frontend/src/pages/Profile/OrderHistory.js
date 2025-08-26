import React, { useState, useEffect } from "react";
import { Table, Card } from "react-bootstrap";

export default function OrderHistory({ user }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch(`http://localhost:8013/orders?user=${encodeURIComponent(user.email)}`);
        const data = await res.json();
        setOrders(data);
      } catch (err) {
        console.error("Error fetching orders:", err);
      }
    };

    if (user) fetchOrders();
  }, [user]);

  return (
    <Card className="p-4 shadow-sm">
      <h3 className="mb-3">Order History</h3>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Total</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.length > 0 ? (
            orders.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>${o.total}</td>
                <td>{o.status}</td>
                <td>{new Date(o.date).toLocaleDateString()}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center">No orders found.</td>
            </tr>
          )}
        </tbody>
      </Table>
    </Card>
  );
}
