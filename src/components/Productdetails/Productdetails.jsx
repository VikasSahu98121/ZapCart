import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Row, Col, Card, Badge, Table } from "react-bootstrap";
import Carousel from "react-bootstrap/Carousel";

export const Productdetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  const fetchProduct = async () => {
    try {
      const res = await fetch(`https://dummyjson.com/products/${id}`);
      const data = await res.json();
      setProduct(data);
    } catch (error) {
      console.error(error.message);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  if (!product) return <p className="text-center mt-4">Loading...</p>;

  return (
    <Container fluid className="py-4" style={{ backgroundColor: "#f5f6f8" }}>
      <Row className="bg-white shadow-sm rounded-4 p-4 g-4">
        <Col md={5} className="d-flex justify-content-center align-items-center">
          <Carousel className="w-100" style={{ maxWidth: 350 }}>
            {product.images.map((img, i) => (
              <Carousel.Item key={i}>
                <img
                  src={img}
                  alt={`slide-${i}`}
                  className="d-block w-100 rounded"
                  style={{
                    objectFit: "cover",
                    maxHeight: "400px",
                    backgroundColor: "#f7f9fc",
                  }}
                />
              </Carousel.Item>
            ))}
          </Carousel>
        </Col>

        <Col md={7}>
          <h3 className="fw-bold">{product.title}</h3>
          <h6 className="text-muted mb-3">{product.brand}</h6>

          <div className="mb-3">
            <Badge bg="success" className="me-2">Low Stock</Badge>
            {product.tags?.[0] && <Badge bg="info">{product.tags[0]}</Badge>}
          </div>

          <p className="mb-3">{product.description}</p>

          <div className="mb-4">
            <span className="fs-4 fw-bold text-primary">${product.price}</span>{" "}
            <span className="text-muted text-decoration-line-through">
              ${Math.round(product.price + (product.price * product.discountPercentage) / 100)}
            </span>{" "}
            <Badge bg="danger">{product.discountPercentage.toFixed(2)}% OFF</Badge>
          </div>

          <Table borderless size="sm" className="bg-light p-3 rounded shadow-sm">
            <tbody>
              <tr>
                <td className="fw-bold">Rating:</td>
                <td>⭐ {product.rating}</td>
              </tr>
              <tr>
                <td className="fw-bold">Stock:</td>
                <td>{product.stock} items</td>
              </tr>
              <tr>
                <td className="fw-bold">Dimensions:</td>
                <td>
                  {product.dimensions?.width}W × {product.dimensions?.height}H ×{" "}
                  {product.dimensions?.depth}D
                </td>
              </tr>
              <tr>
                <td className="fw-bold">Weight:</td>
                <td>{product.weight} kg</td>
              </tr>
              <tr>
                <td className="fw-bold">Shipping:</td>
                <td>{product.shippingInformation || "Ships in 1 month"}</td>
              </tr>
              <tr>
                <td className="fw-bold">Warranty:</td>
                <td>{product.warrantyInformation || "3 year warranty"}</td>
              </tr>
              <tr>
                <td className="fw-bold">Return Policy:</td>
                <td>{product.returnPolicy || "7 days return policy"}</td>
              </tr>
              <tr>
                <td className="fw-bold">SKU:</td>
                <td>{product.sku || "FRA-DOL-DOL-009"}</td>
              </tr>
              <tr>
                <td className="fw-bold">Tags:</td>
                <td>
                  {product.tags?.map((tag, i) => (
                    <Badge key={i} bg="secondary" className="me-1 mb-1">
                      {tag}
                    </Badge>
                  ))}
                </td>
              </tr>
            </tbody>
          </Table>
        </Col>
      </Row>

      <Row className="mt-5">
        <Col>
          <h4 className="mb-4">Customer Reviews</h4>
          {product.reviews?.length > 0 ? (
            product.reviews.map((review, i) => (
              <Card key={i} className="mb-3 shadow-sm border-0">
                <Card.Body>
                  <Card.Title className="mb-1 text-warning">⭐ {review.rating}</Card.Title>
                  <Card.Subtitle className="text-muted mb-2">
                    <strong>{review.reviewerName}</strong> —{" "}
                    <small>{review.date}</small> | {review.reviewerEmail}
                  </Card.Subtitle>
                  <Card.Text>{review.comment}</Card.Text>
                </Card.Body>
              </Card>
            ))
          ) : (
            <p className="text-muted">No reviews available.</p>
          )}
        </Col>
      </Row>
    </Container>
  );
};
