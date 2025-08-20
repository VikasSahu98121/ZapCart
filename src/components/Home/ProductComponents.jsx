import { Card, Button, Col } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Addcart, Removecart } from "../Redux data/Cartslice";

export function Productcomponents(props) {
  const dispatch = useDispatch();
  const { data } = props;
  const navigate = useNavigate();
  const storecart = useSelector((state) => state.cart.storecart);

  const handledetails = () => {
    navigate(`/product/${data.id}`);
  };

  var isInCart;

  const handletoggle = (data) => {
    isInCart = storecart.some((item) => item.id === data.id);
    if (!isInCart) {
      dispatch(Addcart(data));
    } else {
      dispatch(Removecart(data));
    }
  };

  return (
    <Col>
      <Card className="h-100" key={data.id}>
        <button className="bg-transparent border-0 w-100 text-start" onClick={handledetails}>
          <Card.Img
            variant="top"
            src={data.thumbnail}
            className="p-1 my-1 d-block mx-auto"
            alt={data.title}
            style={{
              width: '150px',
              height: '150px',
              objectFit: 'contain'
            }}
          />

          <Card.Body>
            <Card.Title>{data.title}</Card.Title>
            <Card.Text
              className="text-muted"
              style={{
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical'
              }}
            >
              {data.description}
            </Card.Text>

            <div className="d-flex align-items-center mb-1">
              <span className="text-warning me-2">★ {data.rating}</span>
            </div>

            <div>
              <strong>₹{data.price}</strong>{' '}
              <span className="text-muted text-decoration-line-through">
                ₹{Math.floor(data.price + (data.price * data.discountPercentage) / 100)}
              </span>{' '}
              <span className="text-success">({data.discountPercentage}% off)</span>
            </div>

            <small className="text-muted">FREE Ships in 3–5 business days</small>
          </Card.Body>
        </button>

        <Card.Footer className="bg-transparent border-0">
          <Button
            variant={!storecart.some((item) => item.id === data.id) ? "warning" : "danger"}
            className="w-100"
            onClick={() => { handletoggle(data); }}
          >
            {!storecart.some((item) => item.id === data.id) ? "Add to Cart" : "Remove from Cart"}
          </Button>
        </Card.Footer>
      </Card>
    </Col>
  );
}
