import { Button, Card, Col, Container, Row } from "react-bootstrap"
import './Home.css'

import ProductCol from "../componentsss/ProductCol";
import { object } from "yup";
import HomeVideo from "../componentsss/HomeVideo";
import { useSelector } from "react-redux";

const Home = () => {
    const products = useSelector((state) => state.productState.products);

    
    return (
       <>
       <HomeVideo />
       <Container className="my-4">

        <Row>
             {Object.values(products).map((element, index) => (
        <ProductCol element={element} key={index} />
       ))}
        </Row>
       </Container>
      
       

        
        
        </>
    )
}
export default Home;