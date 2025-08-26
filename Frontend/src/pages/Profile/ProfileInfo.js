import React from "react";
import { Form, Button } from "react-bootstrap";

export default function UserDetails({ user, setUser }) {
  const handleUpdate = async () => {
    // Validation: ensure name is not empty
    if (!user.name || !user.name.trim()) {
      alert("Name cannot be empty");
      return;
    }

    try {
      const res = await fetch(`http://localhost:8013/user/${user.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });

      if (res.ok) {
        alert("Profile updated!");
      } else {
        alert("Failed to update profile. Try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Error updating profile. Check console.");
    }
  };

  return (
    <Form className="mb-4">
      <Form.Group className="mb-3">
        <Form.Label>Name</Form.Label>
        <Form.Control
          type="text"
          value={user.name}
          onChange={(e) => setUser({ ...user, name: e.target.value })}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Email</Form.Label>
        <Form.Control type="email" value={user.email} readOnly />
      </Form.Group>


      <Button variant="primary" onClick={handleUpdate}>
        Update Profile
      </Button>
    </Form>
  );
}
