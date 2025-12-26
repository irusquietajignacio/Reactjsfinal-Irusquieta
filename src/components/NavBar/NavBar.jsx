import { Link } from "react-router-dom";
import CartWidget from "../CartWidget/CartWidget";
import "./NavBar.css";

const NavBar = () => {
  return (
    <header className="navbar">
      <Link to="/" className="logo">
        Irusquieta Sounds
      </Link>
      <nav>
        <Link to="/products">Audio</Link>
      </nav>
      <CartWidget />
    </header>
  );
};

export default NavBar;
