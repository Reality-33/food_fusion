import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Cart from "./cart"
function UserDashboard() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const handlePlaceOrder = async () => {
    if (cart.length === 0) return;
    try {
      const { addDoc, collection, serverTimestamp } = await import("firebase/firestore");
      const { db } = await import("../firebase");
      await addDoc(collection(db, "orders"), {
        userId: user?.uid,
        userName: `${user?.fname} ${user?.lname}`,
        items: cart,
        total: cart.reduce((sum, item) => sum + Number(item.price), 0),
        status: "Pending",
        createdAt: serverTimestamp(),
      });
      setCart([]);
      setShowCart(false);
      alert("Order placed successfully!");
    } catch (err) {
      console.error("Order error:", err);
    }
  };

  return (
    <div className="dashboard__wrapper">
      <Header
        search={search}
        setSearch={setSearch}
        setCategoryFilter={setCategoryFilter}
        categoryFilter={categoryFilter}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <div className="dashboard__body">
        <Sidebar
          user={user}
          search={search}
          setSearch={setSearch}
          showCart={showCart}
          setShowCart={setShowCart}
          cart={cart}
        />

        <main className="dashboard__main">
          <Outlet
            context={{
              search,
              categoryFilter,
              cart,
              setCart,
              user,
              
            }}
          />
        </main>
      </div>

      <Cart
        cart={cart}
        setCart={setCart}
        showCart={showCart}
        setShowCart={setShowCart}
        handlePlaceOrder={handlePlaceOrder}
      />
    </div>
  );
}

export default UserDashboard;