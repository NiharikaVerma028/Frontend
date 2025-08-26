import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { useTranslation } from "react-i18next";

export default function Profile() {
  const { t, i18n } = useTranslation();

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    address: "",
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleUpdate = () => {
    
    console.log("Updated profile:", profile);
    alert(t("profileUpdated"));
  };

  const handleLanguageChange = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
    <Container className="my-4">
      <Row className="justify-content-center">
        <Col md={6}>
          <Card className="p-4 shadow-sm">
            <div className="d-flex justify-content-end mb-3">
              <select
                value={i18n.language}
                onChange={handleLanguageChange}
                style={{ padding: "5px" }}
              >
                <option value="en">English</option>
                <option value="hi">हिन्दी</option>
              </select>
            </div>

            <h2 className="mb-4 text-center">{t("myProfile")}</h2>
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>{t("fullName")}</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  placeholder={t("enterFullName")}
                  value={profile.name}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>{t("email")}</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  placeholder={t("enterEmail")}
                  value={profile.email}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>{t("address")}</Form.Label>
                <Form.Control
                  type="text"
                  name="address"
                  placeholder={t("enterAddress")}
                  value={profile.address}
                  onChange={handleChange}
                />
              </Form.Group>

              <Button variant="primary" onClick={handleUpdate} className="w-100">
                {t("updateProfile")}
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
