import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import { GiShoppingCart } from "react-icons/gi";
import { useSelector } from 'react-redux';

export const Navbarcom = () => {
  const counter = useSelector((state) => state.cart.counterStep);

  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand as={Link} to="/">UrbanBuy</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/cart">Cart</Nav.Link>
          </Nav>


          {counter !== 0 && (
            <Nav className="ms-auto position-relative">
              <Nav.Link as={Link} to="/cart">
                <GiShoppingCart size={22} color="white" /> Cart
                <span
                  className="position-absolute top-0 start-100 translate-middle badge bg-primary rounded-pill"
                  style={{ fontSize: "8px" }}
                >
                  {counter}
                </span>
              </Nav.Link>
            </Nav>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};
