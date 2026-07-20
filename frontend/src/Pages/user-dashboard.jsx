import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { collection, onSnapshot, addDoc } from "firebase/firestore";
import { db } from "../firebase";
import { FaCartArrowDown, FaChevronDown, FaChevronUp, FaArrowUp, FaSearch, FaSignOutAlt } from "react-icons/fa";
import foodfusion from "../assets/foodfusion.png";

export default function User() {
  const [cart, setCart] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuItems, setMenuItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [myOrders, setMyOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [loadingMenu, setLoadingMenu] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState("");
  const [showOrders, setShowOrders] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const total = cart.reduce((sum, item) => sum + Number(item.price), 0);

  const filteredMenu = menuItems.filter((item) => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = !categoryFilter || item.category === categoryFilter;
    return matchSearch && matchCategory;
  });

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "orders"), (snapshot) => {
      const userOrders = snapshot.docs
        .map((doc) => ({ id: doc.id, ...doc.data() }))
        .filter((order) => order.userId === user.uid);
      setMyOrders(userOrders);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "menu"), (snapshot) => {
      const items = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setMenuItems(items);
      setLoadingMenu(false);
    });
    return () => unsubscribe();
  }, []);

  const handlePlaceOrder = async () => {
    if (cart.length === 0) return;
    try {
      await addDoc(collection(db, "orders"), {
        userId: user.uid,
        userName: `${user.fname} ${user.lname}`,
        items: cart.map((item) => ({ name: item.name, price: item.price })),
        total,
        status: "pending",
        createdAt: new Date().toISOString(),
      });
      setCart([]);
      setShowCart(false);
      alert("Order placed successfully!");
    } catch (error) {
      console.error(error.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    sessionStorage.clear();
    navigate("/");
  };

  const statusColor = (status) => {
    if (status === "Delivered") return "#27AE60";
    if (status === "Cancelled") return "#C0392B";
    if (status === "Preparing") return "#2980B9";
    return "#C9A84C";
  };

  return (
    <>
      <header>
        <div className="header__icons">
          <div className="header__logo">
            <Link to="/"><img src={foodfusion} alt="" className="header__image" /></Link>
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
            <select id="category" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
              <option value="">All</option>
              <option value="Food">Food</option>
              <option value="Drink">Drink</option>
            </select>
            <div className="header__search--icon"><FaSearch /></div>
          </div>

          <div className={`header__nav${menuOpen ? " show-links" : ""}`}>
            <Link to="/" className="header__nav--link"><div className="header__nav--item">Home</div></Link>
            <Link to="/#services__container" className="header__nav--link"><div className="header__nav--item">Services</div></Link>
            <Link to="/#contact__container" className="header__nav--link"><div className="header__nav--item">Contact</div></Link>
            <button className="button" onClick={handleLogout} style={{ gap: "0.4rem" }}>
              <FaSignOutAlt /> Log out
            </button>
          </div>
        </nav>
      </header>

      <div className="dashboard">
        {/* LEFT COLUMN */}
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
              <span className="client__name">{user?.fname} {user?.lname}</span>
              <span className="client__id">{user?.uid}</span>

              {/* Cart icon */}
              <span
                style={{ cursor: "pointer", position: "relative", display: "inline-flex", alignItems: "center", gap: "0.4rem", color: "var(--gold)", marginTop: "0.5rem" }}
                onClick={() => setShowCart(!showCart)}
              >
                <FaCartArrowDown />
                <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                  {cart.length} {cart.length === 1 ? "item" : "items"}
                </span>
                {cart.length > 0 && (
                  <span style={{
                    position: "absolute", top: "-8px", right: "-8px",
                    background: "var(--gold)", color: "var(--black)",
                    borderRadius: "50%", width: "16px", height: "16px",
                    fontSize: "0.65rem", display: "flex",
                    alignItems: "center", justifyContent: "center", fontWeight: 700,
                  }}>
                    {cart.length}
                  </span>
                )}
              </span>
            </div>
          </div>

          {/* Cart dropdown */}
          {showCart && (
            <div className="cart__dropdown">
              <h3>Your Order</h3>
              {cart.length === 0 ? (
                <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Your cart is empty</p>
              ) : (
                <>
                  {cart.map((item, index) => (
                    <div key={index} className="cart__item">
                      <span>{item.name}</span>
                      <span>₦{item.price}</span>
                      <button className="button button--danger" style={{ padding: "0.2rem 0.6rem", fontSize: "0.75rem" }}
                        onClick={() => setCart(cart.filter((_, i) => i !== index))}>
                        Remove
                      </button>
                    </div>
                  ))}
                  <div className="cart__total">Total: ₦{total.toLocaleString()}</div>
                  <button className="button button--primary" style={{ width: "100%", justifyContent: "center", marginTop: "0.5rem" }} onClick={handlePlaceOrder}>
                    Place Order
                  </button>
                </>
              )}
            </div>
          )}

          {/* My Orders */}
          {myOrders.length > 0 && (
            <div className="my__orders">
              <h3 onClick={() => setShowOrders(!showOrders)}>
                My Orders ({myOrders.length})
                {showOrders ? <FaChevronUp style={{ color: "var(--gold)" }} /> : <FaChevronDown style={{ color: "var(--gold)" }} />}
              </h3>
              {showOrders && myOrders.map((order) => (
                <div key={order.id} className="order__card">
                  <div className="order__top">
                    <span>#{order.id.slice(0, 6).toUpperCase()}</span>
                    <span style={{ color: statusColor(order.status), fontSize: "0.8rem" }}>
                      ● {order.status}
                    </span>
                  </div>
                  <div className="order__items">
                    {order.items.map((item, i) => (
                      <p key={i}>{item.name} — <span style={{ color: "var(--gold)" }}>₦{item.price}</span></p>
                    ))}
                  </div>
                  <div className="order__bottom">
                    <span className="order__total">₦{Number(order.total).toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT COLUMN — Menu */}
        <div>
          <div className="food__menu">
            {loadingMenu ? (
              <p style={{ color: "var(--text-muted)", gridColumn: "1/-1" }}>Loading menu…</p>
            ) : filteredMenu.length > 0 ? (
              filteredMenu.map((item) => (
                <div className="image" key={item.id}>
                  {item.image && <img src={item.image} alt={item.name} />}
                  <span>{item.name}</span>
                  <span>₦{Number(item.price).toLocaleString()}</span>
                  <button className="button button--primary" onClick={() => setCart([...cart, item])}>
                    <FaCartArrowDown /> Add to order
                  </button>
                </div>
              ))
            ) : (
              <p style={{ color: "var(--text-muted)", gridColumn: "1/-1" }}>No items found</p>
            )}
          </div>
        </div>
      </div>

      {/* Back to top */}
      {showBackToTop && (
        <button className="button back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <FaArrowUp />
        </button>
      )}
    </>
  );
}
