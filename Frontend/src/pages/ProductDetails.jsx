import React, { useContext, useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import { FaHeart } from "react-icons/fa6";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import Reviews from "../components/Review.jsx"; 

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]); 
  const { addToCart } = useContext(CartContext);
  const { wishlist, addToWishlist, removeFromWishlist } = useContext(WishlistContext);

  useEffect(() => {
    const getProduct = async () => {
      try {
const res = await fetch(`${process.env.REACT_APP_API_BASE_URL}${process.env.REACT_APP_PRODUCT}/${id}`);
        const data = await res.json();
        setProduct(data[0]);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };
    getProduct();

    // ✅ fetch product-specific reviews from backend (if implemented)
    const getReviews = async () => {
      try {
        const res = await fetch(`http://localhost:8011/review`);
        const data = await res.json();
        setReviews(data);
      } catch (error) {
        console.error("Error fetching reviews:", error);
      }
    };
    getReviews();
  }, [id]);

  if (!product) return <h2>Loading product...</h2>;

  const inWishlist = wishlist.some((item) => item.id === product.id);

  
  const handleWishlistToggle = (p) => {
    if (inWishlist) {
      removeFromWishlist(p.id);
    } else {
      addToWishlist(p);
    }
  };

  //  handle new review submit
  const handleAddReview = async (review) => {
    const newReview = { ...review, productId: product.id };

    // update local state
    setReviews([...reviews, newReview]);

    // save to backend (if JSON server or API exists)
    try {
      await fetch(`http://localhost:8011/reviews=`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newReview),
      });
    } catch (error) {
      console.error("Error saving review:", error);
    }
  };

  return (
    <Container className="my-4">
      <Row>
        <Col md={6}>
          <Card className="p-3">
            <Card.Img
              variant="top"
              src={product.image}
              style={{ objectFit: "contain", maxHeight: "400px" }}
            />
          </Card>
        </Col>

        <Col md={6}>
          <h2>{product.name}</h2>
          <p><strong>Category:</strong> {product.category}</p>
          <p><strong>Price:</strong> ${product.price}</p>
          <p>{product.description}</p>
          <p><strong>Rating:</strong> {product.rating} / 5</p>

          <div className="d-flex gap-2 mt-3 align-items-center">
            <Button variant="success" onClick={() => addToCart({ ...product, quantity: 1 })}>
              Add to Cart
            </Button>
            <Button
              onClick={() => handleWishlistToggle(product)}
              style={{
                background: "none",
                border: "none",
                padding: 0,
                cursor: "pointer",
                lineHeight: 0,
              }}
            >
              <FaHeart color={inWishlist ? "red" : "black"} size={28} />
            </Button>
          </div>
        </Col>
      </Row>

     
      <Row className="mt-4">
        <Col>
          <Reviews reviews={reviews} onAddReview={handleAddReview} />
        </Col>
      </Row>
    </Container>
  );
}
