import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">

        <Link to="/" className="logo">
          <span className="logo-icon">⚠</span>

          <span className="logo-text">
            <span>DISASTER</span>
            <strong>AWARENESS</strong>
          </span>
        </Link>

        <nav className="nav-links">
          <Link to="/" className="nav-link">
            Home
          </Link>

          <Link to="/disasters" className="nav-link">
            Disasters
          </Link>

          <Link to="/safety" className="nav-link">
            Safety Guide
          </Link>

          <Link to="/emergency-kit" className="nav-link">
            Emergency Kit
          </Link>

          <Link to="/quiz" className="nav-link">
            Safety Quiz
          </Link>
        </nav>

        <Link to="/emergency" className="emergency-btn">
          🚨 Emergency
        </Link>

      </div>
    </header>
  );
}

export default Navbar;