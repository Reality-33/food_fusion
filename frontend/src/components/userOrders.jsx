import { useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import { onSnapshot, collection } from "firebase/firestore";
import { db } from "../firebase";
import { FaChevronUp, FaChevronDown } from "react-icons/fa";

function Orders() {
  const { user } = useOutletContext();
  const [showOrders, setShowOrders] = useState(false);
  const [myOrders, setMyOrders] = useState([]);

  useEffect(() => {
    if (!user?.uid) return;
    const unsubscribe = onSnapshot(collection(db, "orders"), (snapshot) => {
      const userOrders = snapshot.docs
        .map((doc) => ({ id: doc.id, ...doc.data() }))
        .filter((order) => order.userId === user.uid);
      setMyOrders(userOrders);
    });
    return () => unsubscribe();
  }, [user]);

  const statusColor = (status) => {
    if (status === "Delivered") return "#27AE60";
    if (status === "Cancelled") return "#C0392B";
    if (status === "Preparing") return "#2980B9";
    return "#C9A84C";
  };

  if (myOrders.length === 0) {
    return (
      <p style={{ color: "var(--text-muted)", padding: "2rem" }}>
        You have no orders yet.
      </p>
    );
  }

  return (
    <div className="my__orders">
      <h3
        onClick={() => setShowOrders(!showOrders)}
        style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "0.5rem" }}
      >
        My Orders ({myOrders.length})
        {showOrders
          ? <FaChevronUp style={{ color: "var(--gold)" }} />
          : <FaChevronDown style={{ color: "var(--gold)" }} />
        }
      </h3>

      {showOrders && (
        <div className="orders__list">
          {myOrders.map((order) => (
            <div key={order.id} className="order__card">
              <div className="order__header">
                <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                  {order.createdAt?.toDate
                    ? order.createdAt.toDate().toLocaleDateString()
                    : ""}
                </span>
                <span
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: statusColor(order.status),
                  }}
                >
                  {order.status}
                </span>
              </div>
              {order.items?.map((item, i) => (
                <div key={i} className="order__item">
                  <span>{item.name}</span>
                  <span>₦{Number(item.price).toLocaleString()}</span>
                </div>
              ))}
              <div className="order__total">
                Total: ₦{Number(order.total).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Orders;