import { Link } from "react-router-dom";
import "./Header.css";
import { UserContext } from "../../context/UserContext";
import { useContext } from "react";

const Header: React.FC = () => {
  const userContext = useContext(UserContext);
  if (!userContext) return null;
  const { user, logout } = userContext;

  return (
    <header className="header">
      <div className="logo">MyWebsite</div>
      <nav className="nav">
        <ul>
          <li><Link to="/">Home</Link></li>
          {!user && (<li><Link to="/login">Login</Link></li>)}
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          {user && (<li><button className="logoutBtn" onClick={logout}>Logout</button></li>)}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
