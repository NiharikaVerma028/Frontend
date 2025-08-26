import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Table, Button, Image, Form } from "react-bootstrap";

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  if (!cartItems || cartItems.length === 0)
    return (
      <Container className="mt-5 text-center">
        <h2>Your cart is empty</h2>
        <Button variant="primary" onClick={() => navigate("/products")}>
          Go to Shop
        </Button>
      </Container>
    );

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <Container className="mt-4">
      <h2 className="mb-4">Shopping Cart</h2>
      <Table striped bordered hover responsive className="align-middle text-center">
        <thead className="table-dark">
          <tr>
            <th>Product</th>
            <th>Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Subtotal</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map((item) => (
            <tr key={item.id}>
              <td>
                <Image src={item.image} alt={item.name} rounded style={{ width: "80px" }} />
              </td>
              <td>{item.name}</td>
              <td>₹{item.price}</td>
              <td>
                <Form.Control
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
                  style={{ width: "80px", margin: "0 auto" }}
                />
              </td>
              <td>₹{(item.price * item.quantity).toFixed(2)}</td>
              <td>
                <Button variant="danger" size="sm" onClick={() => removeFromCart(item.id)}>
                  Remove
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Row className="mt-4 justify-content-end">
        <Col md={4}>
          <div className="d-flex flex-column gap-2">
            <h4>Total: ₹{total.toFixed(2)}</h4>
            <Button variant="secondary" onClick={clearCart}>
              Clear Cart
            </Button>
            <Button variant="success" onClick={() => navigate("/checkout")}>
              Proceed to Checkout
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
}
