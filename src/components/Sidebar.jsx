import { NavLink } from "react-router-dom";

const links = [
  { to: "/dashboard", label: "Overview" },
  { to: "/dashboard/rooms", label: "Manage Rooms" },
  { to: "/dashboard/food", label: "Manage Food" },
  { to: "/dashboard/bookings", label: "Bookings" },
  { to: "/dashboard/orders", label: "Orders" },
];

const Sidebar = () => (
  <aside className="rounded-xl border border-ruby-500/20 bg-luxe-900 p-4">
    <h2 className="mb-4 text-lg font-bold text-gold-400">Admin Panel</h2>
    <nav className="space-y-2">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end={link.to === "/dashboard"}
          className={({ isActive }) =>
            `block rounded-md px-3 py-2 text-sm ${
              isActive ? "bg-ruby-500 text-white" : "text-slate-300 hover:bg-luxe-800"
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  </aside>
);

export default Sidebar;
