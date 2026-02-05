import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">
      <h2>LearnSphere</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/community">Community</Link>
        <Link to="/profile">Profile</Link>
      </div>
    </div>
  );
}

export default Navbar;
