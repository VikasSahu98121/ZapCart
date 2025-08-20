import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Apidata } from "../API/api";
import { setProduct } from "../Redux data/ProductStore";
import { Container, Row, Col, Spinner } from "react-bootstrap";
import { SpinnerCom } from "./Spinner";
import { Productcomponents } from "./ProductComponents";

export const Home = () => {
  const [skip, setSkip] = useState(0)
  const dispatch = useDispatch();
  const [loading, setloading] = useState(false)
  const fetchAllProducts = async () => {
    if (loading) return;
    try {
      setloading(true);
      setTimeout(async () => {
        const response = await Apidata(skip);
        setSkip((Prev) => Prev + 10);
        dispatch(setProduct(response.result.products))
        setloading(false)
      }, 2000)

    } catch (error) {
      console.error("Error f", error);


    } finally {


    }
  };
  const handlescroll = () => {
    const { scrollTop, clientHeight, scrollHeight } = document.documentElement;

    if (scrollTop + clientHeight >= scrollHeight - 50 && !loading) {
      fetchAllProducts();
    }
  }

  useEffect(() => {
    if (products.length === 0) {
      fetchAllProducts();
      console.log("yyryur");
    }

  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handlescroll);
    return () => window.removeEventListener("scroll", handlescroll)
  }, [loading, skip])
  const products = useSelector((state) => state.products.Products);

  return (
    <>
      <Container className="mt-4">
        <Row md={3} className="g-4">
          {products.map((item) =>
          (
            <Productcomponents data={item}></Productcomponents>
          ))}

        </Row>
      </Container>

      {loading && <SpinnerCom color="yellow" loading={loading} />}


    </>
  );
};
