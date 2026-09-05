import { NavLink } from "react-router-dom";
import { FaSearch, FaCartArrowDown } from "react-icons/fa";

function Sidebar({ user, search, setSearch, showCart, setShowCart, cart }) {
  const Navlinks = [
    { name: "Menu", to: "/user" },
    { name: "Orders", to: "/user/orders" },
  ];
  return (
    <div className="client__center">
      {/* Mobile search */}
      <div className="main__search">
        <FaSearch className="main__search--icon" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search menu…"
        />
      </div>

      {/* Profile card */}
      <div className="client__center--main">
        <img
          className="avatar"
          src={`https://api.dicebear.com/7.x/initials/svg?seed=${user?.fname}%20${user?.lname}&backgroundColor=8B6914&textColor=F5F0E8`}
          alt="Avatar"
        />
        <div className="client__details">
          <span className="client__name">
            {user?.fname} {user?.lname}
          </span>

          {/* Cart trigger */}
          <span
            style={{
              cursor: "pointer",
              position: "relative",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              color: "var(--gold)",
              marginTop: "0.5rem",
            }}
            onClick={() => setShowCart(!showCart)}
          >
            <FaCartArrowDown />
            <span
              style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}
            >
              {cart.length} {cart.length === 1 ? "item" : "items"}
            </span>
            {cart.length > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "-8px",
                  right: "-8px",
                  background: "var(--gold)",
                  color: "var(--black)",
                  borderRadius: "50%",
                  width: "16px",
                  height: "16px",
                  fontSize: "0.65rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                }}
              >
                {cart.length}
              </span>
            )}
          </span>
        </div>
      </div>

      {/* Nav links */}
      <div className="sidebar__links">
        {Navlinks.map((navlink) => (
          <NavLink key={navlink.name} to={navlink.to} end={navlink.to === "/user"} >
            {navlink.name}
          </NavLink>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;
