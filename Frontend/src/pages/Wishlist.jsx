import React, { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";
import { CartContext } from "../context/CartContext";
import { Table, Button, Container } from "react-bootstrap";
import AddToCartButton from "../pages/AddToCartButton";

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useContext(WishlistContext);
  const { addToCart } = useContext(CartContext);

  const currentUser = JSON.parse(localStorage.getItem("currentUser")) || { email: "test@example.com" };

  if (wishlist.length === 0) {
    return (
      <Container className="text-center my-5">
        <h2>Your Wishlist is Empty</h2>
      </Container>
    );
  }

  return (
    <Container className="my-4">
      <h2 className="mb-4 text-center">My Wishlist</h2>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Image</th>
            <th>Product Name</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {wishlist
            .filter((item) => item.userEmail === localStorage.getItem("userEmail")) 
            .map((item) => (
              <tr key={item.id}>
                <td>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: "80px", height: "80px", objectFit: "contain" }}
                  />
                </td>
                <td>{item.name}</td>
                <td>${item.price}</td>
                <td>
                  <AddToCartButton product={item} />
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => removeFromWishlist(item.id)}
                  >
                    Remove
                  </Button>
                </td>
              </tr>
            ))}
        </tbody>
      </Table>
    </Container>
  );
}
