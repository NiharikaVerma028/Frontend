import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { Container, Row, Col, Card, Form, Button, Table } from "react-bootstrap";

export default function Checkout() {
  const { cartItems, clearCart } = useContext(CartContext);
  const [shipping, setShipping] = useState({
    name: "",
    address: "",
    city: "",
    zip: "",
  });
  const [paymentMode, setPaymentMode] = useState("cod"); // default COD
  const [payment, setPayment] = useState({
    card: "",
    expiry: "",
    cvv: "",
  });

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePlaceOrder = async () => {
    if (!shipping.name || !shipping.address || !shipping.city || !shipping.zip) {
      alert("Please fill in all shipping details.");
      return;
    }

    if (paymentMode === "card") {
      if (!payment.card || !payment.expiry || !payment.cvv) {
        alert("Please fill in all card details.");
        return;
      }
    }

    const order = {
      shipping,
      cartItems,
      paymentMode,
      payment: paymentMode === "card" ? payment : {},
      total,
      date: new Date().toISOString(),
    };

    try {
      const response = await fetch("http://localhost:8013/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order),
      });

      if (response.ok) {
        alert(`Order placed successfully! Total: ₹${total.toFixed(2)}\nPayment Mode: ${
          paymentMode === "cod" ? "Cash on Delivery" : "Card"
        }`);
        clearCart();
      } else {
        alert("Failed to place order. Try again.");
      }
    } catch (error) {
      console.error("Error saving order:", error);
      alert("Error placing order. Please check server.");
    }
  };

  return (
    <Container className="mt-4">
      <h2 className="mb-4">Checkout</h2>

      {/* Cart Summary */}
      <Card className="mb-4">
        <Card.Header>Cart Summary</Card.Header>
        <Card.Body>
          <Table striped bordered hover responsive>
            <thead className="table-dark">
              <tr>
                <th>Product</th>
                <th>Quantity</th>
                <th>Price (₹)</th>
                <th>Subtotal (₹)</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.quantity}</td>
                  <td>{item.price}</td>
                  <td>{(item.price * item.quantity).toFixed(2)}</td>
                </tr>
              ))}
              <tr>
                <td colSpan="3" className="text-end">
                  <strong>Total</strong>
                </td>
                <td>
                  <strong>₹{total.toFixed(2)}</strong>
                </td>
              </tr>
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      {/* Shipping Info */}
      <Card className="mb-4">
        <Card.Header>Shipping Information</Card.Header>
        <Card.Body>
          <Form>
            <Row className="mb-3">
              <Col md={6}>
                <Form.Control
                  type="text"
                  placeholder="Full Name"
                  value={shipping.name}
                  onChange={(e) => setShipping({ ...shipping, name: e.target.value })}
                />
              </Col>
              <Col md={6}>
                <Form.Control
                  type="text"
                  placeholder="Address"
                  value={shipping.address}
                  onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                />
              </Col>
            </Row>
            <Row className="mb-3">
              <Col md={6}>
                <Form.Control
                  type="text"
                  placeholder="City"
                  value={shipping.city}
                  onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                />
              </Col>
              <Col md={6}>
                <Form.Control
                  type="text"
                  placeholder="Zip Code"
                  value={shipping.zip}
                  onChange={(e) => setShipping({ ...shipping, zip: e.target.value })}
                />
              </Col>
            </Row>
          </Form>
        </Card.Body>
      </Card>

      {/* Payment Mode */}
      <Card className="mb-4">
        <Card.Header>Payment Mode</Card.Header>
        <Card.Body>
          <Form.Select
            value={paymentMode}
            onChange={(e) => setPaymentMode(e.target.value)}
            className="mb-3"
          >
            <option value="cod">Cash on Delivery</option>
            <option value="card">Credit/Debit Card</option>
          </Form.Select>

          {paymentMode === "card" && (
            <Row>
              <Col md={4}>
                <Form.Control
                  type="text"
                  placeholder="Card Number"
                  value={payment.card}
                  onChange={(e) => setPayment({ ...payment, card: e.target.value })}
                />
              </Col>
              <Col md={4}>
                <Form.Control
                  type="text"
                  placeholder="Expiry Date"
                  value={payment.expiry}
                  onChange={(e) => setPayment({ ...payment, expiry: e.target.value })}
                />
              </Col>
              <Col md={4}>
                <Form.Control
                  type="text"
                  placeholder="CVV"
                  value={payment.cvv}
                  onChange={(e) => setPayment({ ...payment, cvv: e.target.value })}
                />
              </Col>
            </Row>
          )}
        </Card.Body>
      </Card>

      <div className="d-flex justify-content-end gap-2">
        <Button variant="secondary" onClick={clearCart}>
          Clear Cart
        </Button>
        <Button variant="success" onClick={handlePlaceOrder}>
          Place Order
        </Button>
      </div>
    </Container>
  );
}
