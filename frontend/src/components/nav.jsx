import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export function Nav() {
  const navigate =useNavigate();
  const handleLogout = () => {
  localStorage.removeItem("user");
  sessionStorage.clear();

  navigate("/");
};
  return (
    <nav>
      <div className="header__nav">
        <Link to="homepage.jsx" className="header__nav--link">
          <div className="header__nav--item a">home</div>
        </Link>
        <Link to="#services__container" className="header__nav--link">
          <div className="header__nav--item b">services</div>
        </Link>
        <Link to="#contact__container" className="header__nav--link">
          <div className="header__nav--item">contact</div>
        </Link>
        <button className="header__nav--link button" onClick={handleLogout}>
          <div className="header__nav--item">Log out</div>
        </button>
      </div>
    </nav>
  );
}
