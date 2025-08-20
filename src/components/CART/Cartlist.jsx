
import { Card, Row, Col, Badge, Button } from "react-bootstrap";
import { Removecart } from "../Redux data/Cartslice";
import { useDispatch, useSelector } from "react-redux";
import { FaTrash } from "react-icons/fa";


export const Cartlist = (props) => {
  const { data } = props;
  const dispatch = useDispatch()

  const Removecardlist = (item) => {
    dispatch(Removecart(item));

  }
  return (
    <Card className="mb-3">
      <Card.Body >
        <Row>
          <Col xs={3} md={2}>
            <img
              src={data.thumbnail || "https://via.placeholder.com/80"}
              alt={data.title}
              className="img-fluid"
            />
          </Col>

          <Col xs={7} md={8}>
            <Card.Title className="mb-1" style={{ fontSize: "1rem" }}>
              {data.title}
            </Card.Title>
            <Card.Subtitle className="mb-1 text-muted" style={{ fontSize: "0.85rem" }}>
              {data.brand}
            </Card.Subtitle>
            <p className="mb-1" style={{ fontWeight: "bold", color: "#dc3545" }}>
              ${data.price.toFixed(2)}
              <Badge bg="warning" text="dark" className="ms-1" style={{ fontSize: "0.75rem" }}>
                {data.discountPercentage.toFixed(2)}% OFF
              </Badge>
            </p>
            <p className="mb-0" style={{ fontSize: "0.8rem" }}>
              {data.availabilityStatus || "In Stock"}
            </p>
          </Col>

          <Col xs={2} md={2} className="text-end">
            <Button
              variant="outline-danger"
              className="  my-5 mt-3 d-flex align-items-center justify-content-center"
              style={{ width: "36px", height: "36px" }}
              onClick={() => Removecardlist(data)}
            >
              <FaTrash size={16} />
            </Button>
          </Col>

        </Row>

      </Card.Body>

    </Card>


  );
};
