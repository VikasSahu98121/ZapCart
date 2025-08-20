import { useSelector } from "react-redux";
import { Cartlist } from "./Cartlist";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useEffect, useState } from "react";

export const Cart = () => {
  const cart = useSelector((state) => state.cart.storecart);
  const items = useSelector((state) => state.cart.counterStep);
  const sum = useSelector((state) => state.cart.sum);

  const [data, setdata] = useState([]);

  const getPromisedata = async (cartItems) => {
    try {
      const results = await Promise.all(
        cartItems.map(async (item) => {
          const response = await fetch(`https://dummyjson.com/products/${item.id}`);
          const data = await response.json();
          return data;
        })
      );
      setdata(results);
    } catch (error) {
      console.error("Error fetching cart item data:", error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      if (cart.length === 0) {
        setdata([]);
        return;
      }
      await getPromisedata(cart);
    };
    fetchData();
  }, [cart]);

  if (data.length === 0 && cart.length === 0) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: "400px", width: "100%" }}>
        <Card style={{ width: '18rem', color: "navy", boxShadow: "2px 4px 6px 4px rgba(67, 68, 68, 0.2)" }} id="No-Item">
          <Card.Body>
            <Card.Title>Shopping</Card.Title>
            <Card.Text>Shopping Cart is empty</Card.Text>
          </Card.Body>
        </Card>
      </div>
    );
  }

  return (
    <Container fluid style={{ backgroundColor: "#eaebeaff" }}>
      <h4 className="mb-1">Shopping Cart</h4>
      <Row>
        <Col md={8} style={{ height: '500px', overflowY: 'auto', padding: '10px' }}>
          {data.map((item) => (
            <Cartlist key={item.id} data={item} />
          ))}
        </Col>

        <Col md={4} style={{ position: 'sticky', top: '10px' }}>
          <Card className="p-3 shadow-sm">
            <h6 className="mb-1">
              Subtotal ({items} {items === 1 ? "item" : "items"}):{" "}
              <span className="text-success">${sum.toFixed(2)}</span>
            </h6>
            <Button variant="warning" className="w-100 fw-bold">
              Proceed to Checkout
            </Button>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};
