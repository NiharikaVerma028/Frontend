import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handle = async () => {
    if (!email || !pass) {
      setError(<p className="alert alert-danger">Please enter email and password</p>);
      return;
    }

    try {
      // Use .env variables for API base URL
      const url = `http://localhost:8011/user/login`;
       let data={ email:email, password: pass }
      let response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data), // POST body
      });
      let result = await response.json();


      
      
      // const data = await response.json();
if(result){
  let Token=result.Token;
  let UserName=result.details.name;
  let Email=result.details.email;
  

        localStorage.setItem("Token", Token);
        localStorage.setItem("UserName", UserName);
        localStorage.setItem("Email", Email);
        
        
           navigate("/");
        setError(<p className="alert alert-success">Login successful</p>);
       
}
      // if (data.id) {
      //   // Login successful
      //   localStorage.setItem("userId", data.id);
      //   localStorage.setItem("userEmail", data.email);
      //   localStorage.setItem("userName", data.name);

      //   alert("Login successful");
      //   navigate("/");
      // } else {
      //   setError(<p className="alert alert-danger">Invalid email or password</p>);
      // }
    } catch (err) {
      console.error(err);
      setError(<p className="alert alert-danger">Something went wrong. Try again.</p>);
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center mt-5">
      <Card style={{ width: "400px" }} className="p-4 shadow">
        <h2 className="text-center mb-3">Login</h2>
        {}
        <Form>
          <Form.Group className="mb-3" controlId="formEmail">
            <Form.Label>Email address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
            />
          </Form.Group>

          <Button variant="primary" className="w-100" onClick={handle}>
            Login
          </Button>
        </Form>
        <p className="mt-3 text-center">
          Don't have an account? <a href="/register">Register</a>
        </p>
      </Card>
    </Container>
  );
}
