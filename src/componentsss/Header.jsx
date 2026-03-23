import './Header.css'
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { Container, Nav, Navbar } from 'react-bootstrap';
import { FaCartShopping } from 'react-icons/fa6';
import { useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import Search from './Search';  // ✅ import Search

const Header = ({onSearchOpen}) => {  // ✅ receive products
  const { cartItems } = useSelector((state) => state.productState);
  const [activeLink, setActiveLink] = useState("home");

  const handleNavClick = (linkName) => {
    setActiveLink(linkName);
  };

  return (
    <>

      <Navbar expand="lg" className="bg_color">
        <img style={{ width: "40px" }} src="/logo.avif" alt="Espadas" />
        <Container>
          <Navbar.Brand className="text_color shopy" as={Link} to="/">ESPADAS</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link className="text_coloor fw-bold" as={Link} to="/">Home</Nav.Link>
              <Nav.Link className="text_coloor fw-bold" as={Link} to="/products">Products</Nav.Link>
            </Nav>
            <Nav className="ms-auto">
              <Nav.Link className="text_coloor position-relative" as={Link} to="/cart">
                <FaCartShopping />
                <span className="span1">{cartItems.length}</span>
              </Nav.Link>

              <Nav.Link
                onClick={(e) => {
                  e.preventDefault();
                  onSearchOpen();  // ✅ this calls App's setShowSearch(true)
                  handleNavClick("search");
                }}
              >
                <FaSearch className="icon" style={{ cursor: "pointer" }} />
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
};

export default Header;