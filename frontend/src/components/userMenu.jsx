import { useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import { onSnapshot, collection } from "firebase/firestore";
import { db } from "../firebase";
import { FaCartArrowDown } from "react-icons/fa";

function Menu() {
  const { search, categoryFilter, cart, setCart } = useOutletContext();
  const [menuItems, setMenuItems] = useState([]);
  const [loadingMenu, setLoadingMenu] = useState(true);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "menu"), (snapshot) => {
      const items = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setMenuItems(items);
      setLoadingMenu(false);
    });
    return () => unsubscribe();
  }, []);

  const filteredMenu = menuItems.filter((item) => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = !categoryFilter || item.category === categoryFilter;
    return matchSearch && matchCategory;
  });

  return (
    <div className="food__menu">
      {loadingMenu ? (
        <p style={{ color: "var(--text-muted)", gridColumn: "1/-1" }}>
          Loading menu…
        </p>
      ) : filteredMenu.length > 0 ? (
        filteredMenu.map((item) => (
          <div className="image" key={item.id}>
            {item.image && <img src={item.image} alt={item.name} />}
            <span>{item.name}</span>
            <span>₦{Number(item.price).toLocaleString()}</span>
            <button
              className="button button--primary"
              onClick={() => setCart([...cart, item])}
            >
              <FaCartArrowDown /> Add to order
            </button>
          </div>
        ))
      ) : (
        <p style={{ color: "var(--text-muted)", gridColumn: "1/-1" }}>
          No items found
        </p>
      )}
    </div>
  );
}

export default Menu;