import React, { useState, useEffect, useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { WishlistContext } from "../context/WishlistContext";
import { CartContext } from "../context/CartContext";
import { FaHeart } from "react-icons/fa6";
import { Card, Row, Col, Container } from "react-bootstrap";
import AddToCartButton from "../pages/AddToCartButton"; // make sure the path is correct

export default function ProductCatalog() {
  const [products, setProducts] = useState([]);
  const { wishlist, addToWishlist, removeFromWishlist } = useContext(WishlistContext);

  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const search = query.get("search") || "";

  useEffect(() => {
    const getProducts = async () => {
      try {
        const res = await fetch("http://localhost:8011/product");
        const data = await res.json();
        console.log(res)
        const filtered = data.filter((p) =>
          p.name.toLowerCase().includes(search.toLowerCase())
        );
        setProducts(filtered);
      } catch (error) {
        console.log("Error fetching products:", error);
      }
    };
    getProducts();
  }, [search]);

  if (!products.length) return <p>Loading products...</p>;

  const handleWishlistToggle = (product) => {
    const isInWishlist = wishlist.some((item) => item.id === product.id);
    if (isInWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <Container className="my-4">
      <h1 className="mb-4 text-center">Products</h1>
      <Row xs={1} sm={2} md={3} lg={4} className="g-4">
        {products.map((p) => {
          const inWishlist = wishlist.some((item) => item.id === p.id);

          return (
            <Col key={p.id}>
              <Card className="h-100 shadow-sm">
                <Card.Img
                  variant="top"
                  src={p.image}
                  style={{ objectFit: "contain", height: "180px" }}
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="text-center">{p.name}</Card.Title>
                  <Card.Text className="text-center text-success fw-bold">
                    ${p.price}
                  </Card.Text>

                  <div className="mt-auto d-grid gap-2">
                    {/* Reusable AddToCartButton */}
                    <AddToCartButton product={p} />

                    {/* Wishlist Toggle */}
                    <button
                      style={{
                        background: "none",
                        border: "none",
                        padding: 0,
                        cursor: "pointer",
                      }}
                      onClick={() => handleWishlistToggle(p)}
                    >
                      <FaHeart color={inWishlist ? "red" : "black"} />
                    </button>

                    {/* View Details */}
                    <Link
                      to={`/products/${p.id}`}
                      className="btn btn-primary"
                    >
                      View Details
                    </Link>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>
    </Container>
  );
}
