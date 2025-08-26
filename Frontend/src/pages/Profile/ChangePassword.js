import React, { useState } from "react";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";

export default function UpdatePassword() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [variant, setVariant] = useState("danger");

  const userEmail = localStorage.getItem("userEmail");
  const userId = localStorage.getItem("userId");

  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!userEmail || !userId) {
      setMessage("⚠️ No user logged in");
      setVariant("warning");
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage("❌ New & Confirm password do not match");
      setVariant("danger");
      return;
    }

    try {
      // PATCH request to backend
      const url = `http://localhost:8011/user/:${userEmail}`;

      const res = await fetch(url, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ oldPassword, newPassword }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("✅ Password updated successfully");
        setVariant("success");

        // Reset fields
        setOldPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        setMessage(data.error || "⚠️ Error updating password");
        setVariant("danger");
      }
    } catch (err) {
      console.error(err);
      setMessage("⚠️ Something went wrong");
      setVariant("danger");
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
      <Card style={{ width: "400px" }} className="p-4 shadow">
        <h3 className="text-center mb-4">Update Password</h3>

        {message && <Alert variant={variant} className="text-center">{message}</Alert>}

        <Form onSubmit={handleUpdate}>
          <Form.Group className="mb-3" controlId="oldPassword">
            <Form.Label>Old Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter old password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="newPassword">
            <Form.Label>New Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="confirmPassword">
            <Form.Label>Confirm New Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </Form.Group>

          <Button type="submit" variant="primary" className="w-100">
            Update Password
          </Button>
        </Form>
      </Card>
    </Container>
  );
}
