import React, { useState } from "react";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handle = async () => {
    if (!name || !email || !pass) {
      setError("Please fill in all fields");
      return;
    }

    // console.log({name,email,password:pass})
    // console.log(JSON.stringify({ name, email, password: pass }))

    try {
      
      const url = `http://localhost:8011/user/`;

      let response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password: pass }), 
      });
      console.log(response)
     if(response.ok){
      navigate("/login")
     }else{
      setError("Something went wrong. Try again.");
     }

    } catch (err) {
      console.error(err);
      setError("Something went wrong. Try again.");
    }
  };

  return (
    <Container className="d-flex justify-content-center mt-5">
      <Card className="p-4 shadow" style={{ width: "400px" }}>
        <Card.Header className="text-center">
          <h4>Register</h4>
        </Card.Header>
        <Card.Body>
          {error && <Alert variant="danger">{error}</Alert>}

          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Enter password"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
              />
            </Form.Group>

            <Button variant="primary" className="w-100" onClick={handle}>
              Register
            </Button>
          </Form>
        </Card.Body>
        <Card.Footer className="text-center">
          <small>
            Already have an account? <a href="/login">Login</a>
          </small>
        </Card.Footer>
      </Card>
    </Container>
  );
}
