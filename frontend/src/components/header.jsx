import { Link, useNavigate } from "react-router-dom";
import { FaSearch, FaSignOutAlt } from "react-icons/fa";

function Header({
  search,
  setSearch,
  setCategoryFilter,
  categoryFilter,
  menuOpen,
  setMenuOpen,
}) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    sessionStorage.clear();
    navigate("/");
  };

  return (
    <header>
      <div className="header__icons">
        <div className="header__logo" onClick={() => navigate("/")}>
          Food Fusion
        </div>
        <div className="header__btn--container">
          <button className="button" onClick={() => setMenuOpen(!menuOpen)}>
            <i className="fa-solid fa-bars"></i>
          </button>
        </div>
      </div>

      <nav>
        <div className="header__search">
          <input
            type="search"
            className="header__search--input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search the menu…"
          />
          <select
            id="category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="">All</option>
            <option value="Food">Food</option>
            <option value="Drink">Drink</option>
          </select>
          <div className="header__search--icon">
            <FaSearch />
          </div>
        </div>

        <div className={`header__nav${menuOpen ? " show-links" : ""}`}>
          <Link to="/" className="header__nav--link">
            <div className="header__nav--item">Home</div>
          </Link>
          <Link to="/#services__container" className="header__nav--link">
            <div className="header__nav--item">Services</div>
          </Link>
          <Link to="/#contact__container" className="header__nav--link">
            <div className="header__nav--item">Contact</div>
          </Link>
          <button
            className="button"
            onClick={handleLogout}
            style={{ gap: "0.4rem" }}
          >
            <FaSignOutAlt /> Log out
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Header;