export function Aside({ activeSection, onNavigate }) {
  const navItems = [
    { id: "menuSection", label: "Menu" },
    { id: "orderSection", label: "Orders" },
    
  ];
  return (
    <aside className="admin__sidebar">
      <ul>
        {navItems.map((item) => (
          <li
            key={item.id}
            data-target={item.id}
            className={activeSection === item.id ? "active" : ""}
            onClick={() => onNavigate(item.id)}
          >
            {item.label}
          </li>
        ))}
      </ul>
    </aside>
  );
}
