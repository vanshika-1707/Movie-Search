import { Link } from "react-router-dom";
import "../css/NavBar.css";

function Navbar({ toggleTheme }) {
  return (
    <nav className="navBar">
      <div className="navBar-brand">
  <Link to="/">
    <span className="logo-icon">🎬</span> <span className="logo-text">CineVerse</span>
  </Link>
</div>
      <div className="navBar-right">
        <Link to="/" className="nav-links">Home</Link>
        <Link to="/favorites" className="nav-links">Favorites</Link>
        <button onClick={toggleTheme} className="theme-toggle">🌙/☀️</button>
      </div>
    </nav>
  );
}

export default Navbar;
