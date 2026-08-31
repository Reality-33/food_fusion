import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaBars } from "react-icons/fa";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
  onSnapshot,
} from "firebase/firestore";
import { Aside } from "../components/aside";
import { Nav } from "../components/nav";
import Logo from "../components/logo";
export default function Admin() {
  const [activeSection, setActiveSection] = useState("menuSection");
  const [orders, setOrders] = useState([]);
  const [newOrders, setNewOrders] = useState(0);
  const [lastSeen] = useState(
    () => localStorage.getItem("lastSeenOrders") || new Date().toISOString(),
  );

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "orders"), (snapshot) => {
      const allOrders = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setOrders(allOrders);
      const unseen = allOrders.filter((o) => o.createdAt > lastSeen).length;
      setNewOrders(unseen);
    });
    return () => unsubscribe();
  }, [lastSeen]);

  const handleNavigate = (section) => {
    setActiveSection(section);
    if (section === "orderSection") {
      const now = new Date().toISOString();
      localStorage.setItem("lastSeenOrders", now);
      setNewOrders(0);
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    await updateDoc(doc(db, "orders", orderId), { status: newStatus });
  };

  const statusColor = (status) => {
    if (status === "Delivered") return "#27AE60";
    if (status === "Cancelled") return "#C0392B";
    if (status === "Preparing") return "#2980B9";
    return "#C9A84C";
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <header>
        <div className="header__icons">
          <Logo />
          <div className="header__btn--container">
            <button className="button">
              <FaBars />
            </button>
          </div>
        </div>
        <span className="admin-header-title">Food Fusion Admin</span>
        <Nav />
      </header>

      <main className="admin__dashboard">
        <Aside
          activeSection={activeSection}
          onNavigate={handleNavigate}
          newOrders={newOrders}
        />

        <section className="admin__content">
          {/* MENU SECTION */}
          <section
            id="menuSection"
            className={`admin__section ${activeSection === "menuSection" ? "active" : ""}`}
          >
            <h3>Manage Menu</h3>
            <Add />
          </section>

          {/* ORDERS SECTION */}
          <section
            id="orderSection"
            className={`admin__section ${activeSection === "orderSection" ? "active" : ""}`}
          >
            <h3>
              Orders{" "}
              {newOrders > 0 && <span className="badge">{newOrders}</span>}
            </h3>
            <div className="orders__list">
              {orders.length === 0 ? (
                <p style={{ color: "var(--text-muted)" }}>No orders yet</p>
              ) : (
                orders.map((order) => (
                  <div key={order.id} className="order__card">
                    <div className="order__top">
                      <span>#{order.id.slice(0, 6).toUpperCase()}</span>
                      <span style={{ color: "var(--text-secondary)" }}>
                        {order.userName}
                      </span>
                    </div>
                    <div className="order__items">
                      {order.items.map((item, i) => (
                        <p key={i}>
                          {item.name} —{" "}
                          <span style={{ color: "var(--gold)" }}>
                            ₦{item.price}
                          </span>
                        </p>
                      ))}
                    </div>
                    <div className="order__bottom">
                      <span className="order__total">
                        ₦{Number(order.total).toLocaleString()}
                      </span>
                      <select
                        className="order__status"
                        value={order.status}
                        onChange={(e) =>
                          handleStatusUpdate(order.id, e.target.value)
                        }
                      >
                        <option value="pending">Pending</option>
                        <option value="Preparing">Preparing</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </section>
      </main>
    </motion.div>
  );
}

function Add() {
  const [food, setFood] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("Food");
  const [items, setItems] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "menu"), (snapshot) => {
      setItems(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  async function handleAdd(e) {
    e.preventDefault();
    if (!food.trim() || !price.trim()) return;
    const data = { name: food, price, image, category };
    if (editId) {
      await updateDoc(doc(db, "menu", editId), data);
      setEditId(null);
    } else {
      await addDoc(collection(db, "menu"), data);
    }
    setFood("");
    setPrice("");
    setImage("");
    setCategory("Food");
  }

  async function handleDelete(id) {
    await deleteDoc(doc(db, "menu", id));
  }

  function handleEdit(item) {
    setFood(item.name);
    setPrice(item.price);
    setImage(item.image || "");
    setCategory(item.category || "Food");
    setEditId(item.id);
  }

  return (
    <>
      <form className="admin__form" onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Food name"
          value={food}
          onChange={(e) => setFood(e.target.value)}
        />
        <input
          type="text"
          placeholder="Price (₦)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Food">Food</option>
          <option value="Drink">Drink</option>
        </select>
        <button type="submit" className="button button--primary">
          {editId ? "Update Item" : "Add Item"}
        </button>
      </form>

      <motion.div
        className="admin__food-list"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.06 } },
        }}
      >
        {items.map((item) => (
          <motion.div
            key={item.id}
            className="admin__food-card"
            variants={{
              hidden: { opacity: 0, x: -10 },
              visible: { opacity: 1, x: 0 },
            }}
          >
            <span className="admin__food--name">{item.name}</span>
            <span className="admi__food--price">{item.category}</span>
            <span className="admin__food--price">₦{item.price}</span>
            <div className="actions">
              <button className="button" onClick={() => handleEdit(item)}>
                Edit
              </button>
              <button
                className="button button--danger"
                onClick={() => handleDelete(item.id)}
              >
                Delete
              </button>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </>
  );
}
