import { Container, Modal } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import "./Cart.css"
import { FaTrashAlt } from "react-icons/fa";
import { cartItemDecrement, cartItemIncrement, removeCartItems } from "../redux/productSlice";
import { useMemo, useState } from "react";
import { toast } from "react-toastify";

const Cart = () => {
    const [show, setShow] = useState(false);
    const [removeItemId, setRemoveItem] = useState(null);
    const dispatch = useDispatch();
    const { cartItems } = useSelector((state) => state.productState);

    const totalPrice = useMemo(() => {
        return cartItems.reduce((total, item) => total + item.quantity * item.price, 0);
    }, [cartItems]);

    const handleShow = (id) => { setRemoveItem(id); setShow(true); };
    const handleClose = () => setShow(false);

    const removeCart = () => {
        dispatch(removeCartItems(removeItemId));
        setShow(false);
        toast.success("Item removed");
    };

    return (
        <div className="cart-page">
            <Container>
                {cartItems.length > 0 ? (
                    <>
                        <h2 className="cart-title">Your <span>Cart</span></h2>
                        <table className="cart-table">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Product</th>
                                    <th>Photo</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th>Remove</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cartItems.map((item, i) => (
                                    <tr key={item.id}>
                                        <td>{i + 1}</td>
                                        <td>{item?.title}</td>
                                        <td>
                                            <img
                                                className="cart-img"
                                                src={item?.images?.[0]}
                                                alt={item?.title}
                                            />
                                        </td>
                                        <td className="cart-price">
                                            ₹{item.price} × {item.quantity} = ₹{(item.price * item.quantity).toFixed(2)}
                                        </td>
                                        <td>
                                            <div className="qty-controls">
                                                <button
                                                    className="qty-btn plus"
                                                    onClick={() => dispatch(cartItemIncrement(item.id))}
                                                >+</button>
                                                <span className="qty-value">{item.quantity}</span>
                                                <button
                                                    className="qty-btn minus"
                                                    disabled={item.quantity < 2}
                                                    onClick={() => dispatch(cartItemDecrement(item.id))}
                                                >−</button>
                                            </div>
                                        </td>
                                        <td>
                                            <button className="remove-btn" onClick={() => handleShow(item.id)}>
                                                <FaTrashAlt size={13} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                <tr className="total-row">
                                    <td colSpan={6}>
                                        <p className="total-text">
                                            Total: <span>₹{totalPrice.toFixed(2)}</span>
                                        </p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </>
                ) : (
                    <div className="cart-empty">
                        <h4>Your cart is empty</h4>
                    </div>
                )}
            </Container>

            {/* Modal */}
            <Modal show={show} onHide={handleClose} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Remove Item</Modal.Title>
                </Modal.Header>
                <Modal.Body>Are you sure you want to remove this item?</Modal.Body>
                <Modal.Footer>
                    <button className="btn-cancel" onClick={handleClose}>Cancel</button>
                    <button className="btn-confirm" onClick={removeCart}>Remove</button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default Cart;