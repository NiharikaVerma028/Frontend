import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Home() {
  const { t } = useTranslation();
  const userName = localStorage.getItem("userName") || t("guest");

  return (
    <Container className="my-5">
      <h1 className="text-center mb-4">
        {t("welcome")}, {userName}!
      </h1>

      <Row className="mb-4">
        <Col>
          <Card className="text-center shadow-sm">
            <Card.Body>
              <Card.Title>{t("shop_products")}</Card.Title>
              <Card.Text>{t("explore_products")}</Card.Text>
              <Link to="/products">
                <Button variant="primary">{t("view_products")}</Button>
              </Link>
            </Card.Body>
          </Card>
        </Col>

        <Col>
          <Card className="text-center shadow-sm">
            <Card.Body>
              <Card.Title>{t("my_profile")}</Card.Title>
              <Card.Text>{t("view_edit_profile")}</Card.Text>
              <Link to="/profile">
                <Button variant="success">{t("go_to_profile")}</Button>
              </Link>
            </Card.Body>
          </Card>
        </Col>

        <Col>
          <Card className="text-center shadow-sm">
            <Card.Body>
              <Card.Title>{t("my_orders")}</Card.Title>
              <Card.Text>{t("check_order_history")}</Card.Text>
              <Link to="/orders">
                <Button variant="warning">{t("view_orders")}</Button>
              </Link>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <div className="text-center mt-5">
        <h4>{t("happy_shopping")}</h4>
        <p>{t("best_products_best_prices")}</p>
      </div>
    </Container>
  );
}
