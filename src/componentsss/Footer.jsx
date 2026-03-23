import { Container } from "react-bootstrap";
import "./Footer.css"

const Footer = ()=>{
    return (
        <footer className="footer">
      <div className="footer-container">
        <h3 className="footer-logo">ESPADAS</h3>

        <ul className="footer-links">
          <li><a href="/">Home</a></li>
          <li><a href="/products">Products</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>

        <p className="footer-copy">
          © {new Date().getFullYear()} ESPADAS. All rights reserved.
        </p>
      </div>
    </footer>
    )
}
export default Footer;