import React, { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProfileInfo from "./ProfileInfo";
import ChangePassword from "./ChangePassword";
import OrderHistory from "./OrderHistory";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState({ text: "", type: "" });

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    const token = localStorage.getItem("token"); // optional JWT token if you implement auth

    if (userId) {
      const fetchUser = async () => {
        try {
          const res = await fetch(
            `http://localhost:8013/${userId}`,
            {
              method: "GET",
              headers: {
                "Content-Type": "application/json",
                // "Authorization": `Bearer ${token}` // uncomment if using JWT
              },
            }
          );

          const data = await res.json();
          if (res.ok) {
            setUser(data);
          } else {
            setMessage({ text: data.error || "Failed to fetch user", type: "danger" });
          }
        } catch (err) {
          console.error(err);
          setMessage({ text: "Something went wrong", type: "danger" });
        }
      };

      fetchUser();
    }
  }, []);

  return (
    <Container className="my-4">
      {message.text && (
        <p className={` ${message.type === "success" ? "alert alert-success" : "alert alert-danger"}`}>
          {message.text}
        </p>
      )}

      {user ? (
        <Row>
          <Col md={6}>
            <ProfileInfo user={user} setUser={setUser} setMessage={setMessage} />
          </Col>
          <Col md={6}>
            <OrderHistory user={user} />
          </Col>
        </Row>
      ) : (
        <p className="text-danger">Please log in to view your profile.</p>
      )}
    </Container>
  );
}
