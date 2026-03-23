import { Button, Card, Col, Container, Row } from "react-bootstrap"
import { useDispatch } from "react-redux"
import { Link } from "react-router-dom"
import { addCartItems } from "../redux/productSlice";
import "./ProductCol.css"

const ProductCol = ({ element }) => {
    const dispatch = useDispatch();
    const trunateString = (str, maxLength) => {
        if (str.length > maxLength) {
            return (str.substring(0, 20) + '...')
        }
        else {
            return str;
        }


    }


    const countProducts = () => {

        // setCartItems(cartItems + 1);
        dispatch(addCartItems(element));


    }
    return (
        <>
            <Col sm={12} md={6} lg={4} xxl={3} className="my-4 mmm">
                <Card className="p-3 img1" style={{ width: '18rem' }}>
                    <Link to={`/details/${element.id}`}>
                        <Card.Img
                            className="img2"
                            variant="top"
                            src={element?.images?.[0] ?? 'https://media.istockphoto.com/id/1398189751/vector/unavailable-grunge-rubber-stamp.jpg'}
                        />
                    </Link>
                    <Card.Body>
                        {/* Title */}
                        <Card.Title>
                            {trunateString(element?.title ?? 'Name not available', 15)}
                        </Card.Title>

                        {/* Brand & Category */}
                        <Card.Text className="text-muted" style={{ fontSize: '12px' }}>
                            {element?.brand ?? 'Unknown Brand'} · {element?.category ?? ''}
                        </Card.Text>

                        {/* Price + Discount */}
                        <Card.Text className="fw-bold">
                            ₹{element?.price ?? 'Not Available'}
                            {element?.discountPercentage && (
                                <span className="text-success ms-2" style={{ fontSize: '13px' }}>
                                    -{element.discountPercentage}% OFF
                                </span>
                            )}
                        </Card.Text>

                        {/* Description */}
                        <Card.Text>
                            {trunateString(element?.description ?? 'Description not available', 60)}
                        </Card.Text>

                        {/* Rating & Stock */}
                        <Card.Text style={{ fontSize: '13px' }}>
                            ⭐ {element?.rating ?? 'N/A'} &nbsp;|&nbsp;
                            <span className={element?.stock > 0 ? 'text-success' : 'text-danger'}>
                                {element?.stock > 0 ? `In Stock (${element.stock})` : 'Out of Stock'}
                            </span>
                        </Card.Text>

                        {/* Shipping */}
                        <Card.Text style={{ fontSize: '12px', color: '#888' }}>
                            🚚 {element?.shippingInformation ?? ''}
                        </Card.Text>

                        <Button className="ccc" onClick={countProducts}>Add to Cart</Button>
                    </Card.Body>
                </Card>
            </Col>
        </>

    )
}
export default ProductCol;