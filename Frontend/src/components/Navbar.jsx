import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Navbar, Nav, Container, NavDropdown } from "react-bootstrap";
import Search from "./Search";
import { useTranslation } from "react-i18next";

export default function AppNavbar() {
  const navigate = useNavigate();
  const { i18n } = useTranslation();
  
  const [nav, setNav] = useState();

  // Check login status when component mounts
  useEffect(() => {
   
    if (localStorage.getItem("Token")) {
      setNav(
        <>
          {/* <NavDropdown title={Name} id="user-dropdown" align="end"> */}
                {/* <NavDropdown.Item onClick={handleLogout}>Logout</NavDropdown.Item> */}
              {/* </NavDropdown> */}
              <Nav.Link as={Link} to="/logout">Logout</Nav.Link>
        </>
      );
    } else {
      setNav(<>
         <>
                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                <Nav.Link as={Link} to="/register">Register</Nav.Link>
              </>
      </>);
    }
  },[]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const handleLanguageChange = (lang) => {
    i18n.changeLanguage(lang);
  };

  return (
    <Navbar bg="light" expand="lg" className="mb-4">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold">
          E-Shop
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          {/* Left Navigation */}
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/products">{i18n.t("products")}</Nav.Link>
            <Nav.Link as={Link} to="/wishlist">{i18n.t("wishlist")}</Nav.Link>
            <Nav.Link as={Link} to="/cart">{i18n.t("cart")}</Nav.Link>
            <Nav.Link as={Link} to="/checkout">{i18n.t("checkout")}</Nav.Link>
            <Nav.Link as={Link} to="/profile">{i18n.t("profile")}</Nav.Link>
            
              <>
                <Nav.Link as={Link} to="/admin">Admin</Nav.Link>
                <Nav.Link as={Link} to="/changePassword">Change Password</Nav.Link>
              </>
           
          </Nav>

          {/* Search */}
          <Search />

          {/* Right Nav */}
          <Nav className="ms-3 align-items-center">
            {/* Language Switcher */}
            <NavDropdown title={i18n.language.toUpperCase()} id="language-dropdown">
              <NavDropdown.Item onClick={() => handleLanguageChange("en")}>EN</NavDropdown.Item>
              <NavDropdown.Item onClick={() => handleLanguageChange("hi")}>HI</NavDropdown.Item>
            </NavDropdown>
           {nav}
           
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
