import "./header.css";

import { Link } from "react-router-dom";

const Header = () => (
  <div className="header-container">
    <img
      src="https://res.cloudinary.com/dyvxdlyrr/image/upload/v1767860003/Article-Header_Ecommerce_Website_ntzksx.webp"
      alt="banner"
      className="banner-img"
    />

    <ul className="nav-options">
      <li>
        <Link to="/">Home</Link>
      </li>
      <li>
        <Link to="/products">Products</Link>
      </li>
      <li>
        <Link to="/contact">Contact</Link>
      </li>
    </ul>
  </div>
);
export default Header;
