import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { gsap } from "gsap";
import { useApp } from "../context/AppContext";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Rooms", to: "/rooms" },
  { label: "Restaurant", to: "/restaurant" },
  { label: "Contact", to: "/contact" },
];

const Navbar = () => {
  const { cart, user, logout, toggleTheme, isDarkMode } = useApp();
  const navRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    gsap.fromTo(navRef.current, { opacity: 0, y: -18 }, { opacity: 1, y: 0, duration: 0.8 });
  }, []);

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-30 border-b backdrop-blur-xl ${
        isDarkMode
          ? "border-ruby-500/20 bg-luxe-950/85 text-slate-100"
          : "border-slate-300 bg-white/85 text-slate-900"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to="/" className="text-xl font-extrabold text-gold-400">
          HotelHub Manager
        </Link>
        <button className="rounded-lg border border-ruby-500/20 px-3 py-1 text-sm md:hidden" onClick={() => setMenuOpen((prev) => !prev)}>
          Menu
        </button>
        <nav
          className={`${menuOpen ? "flex" : "hidden"} absolute left-4 right-4 top-16 flex-col gap-4 rounded-xl border p-4 md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0 ${
            isDarkMode ? "border-ruby-500/20 bg-luxe-900" : "border-slate-300 bg-white"
          }`}
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? "text-gold-400"
                  : `${isDarkMode ? "text-slate-200" : "text-slate-700"} transition hover:text-ruby-400`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button className="rounded-full border border-ruby-500/20 px-2 py-1 text-xs" onClick={toggleTheme}>
            {isDarkMode ? "Light Mode" : "Dark Mode"}
          </button>
          <Link to="/cart" className="text-sm font-semibold text-ruby-400">
            Cart ({cart.reduce((sum, item) => sum + item.qty, 0)})
          </Link>
          <Link to="/profile" className="rounded border border-ruby-500/40 px-3 py-1 text-sm">
            Profile
          </Link>
          <Link to="/dashboard" className="rounded border border-ruby-500/40 px-3 py-1 text-sm">
            Dashboard
          </Link>
          {user ? (
            <button onClick={logout} className="btn-primary text-sm">
              Logout
            </button>
          ) : (
            <Link to="/login" className="btn-primary text-sm">
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
