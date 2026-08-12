import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">

      <div className="logo">

        <div className="logo-circle">
          A
        </div>

        <div className="logo-text">
          <h2>AbilityConnect</h2>
          <p>Empowering Every Ability</p>
        </div>

      </div>

      <nav className="nav-links">

        <a href="#home">Home</a>

        <a href="#features">Features</a>

        <a href="#services">Services</a>

        <a href="#community">Community</a>

        <a href="#contact">Contact</a>

      </nav>

      <div className="nav-buttons">

        <Link to="/login" className="login-btn">
          Login
        </Link>

        <Link to="/register" className="register-btn">
          Create Account
        </Link>

      </div>

    </header>
  );
}

export default Navbar;