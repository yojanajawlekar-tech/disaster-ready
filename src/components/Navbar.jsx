import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">

        <Link to="/" className="logo">
          🚨 DisasterReady
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/disasters">Disasters</Link>
          <Link to="/emergency">Emergency</Link>
          <Link to="/quiz">Quiz</Link>
          <Link to="/kit">Emergency Kit</Link>
          <Link to="/login">Login</Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;