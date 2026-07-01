import { createContext, useContext, useEffect, useMemo, useState } from "react";
import initialRooms from "../data/rooms";
import initialFood from "../data/food";

const AppContext = createContext(null);

const readStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const normalizeCart = (items) => {
  if (!Array.isArray(items)) return [];
  return items
    .filter((item) => item && item.id && item.name)
    .map((item) => ({
      ...item,
      price: Number(item.price) || 0,
      qty: Math.max(1, Number(item.qty) || 1),
    }));
};

const normalizeOrders = (items) => {
  if (!Array.isArray(items)) return [];
  return items
    .filter((order) => order && order.id)
    .map((order) => ({
      ...order,
      createdAt: order.createdAt || new Date().toISOString(),
      items: normalizeCart(order.items),
      total: Number(order.total) || 0,
    }));
};

const normalizeBookings = (items) => {
  if (!Array.isArray(items)) return [];
  return items
    .filter((booking) => booking && booking.id)
    .map((booking) => ({
      ...booking,
      guests: Math.max(1, Number(booking.guests) || 1),
      total: Number(booking.total) || 0,
    }));
};

export const AppProvider = ({ children }) => {
  const [rooms, setRooms] = useState(() => readStorage("hh_rooms", initialRooms));
  const [foodMenu, setFoodMenu] = useState(() => readStorage("hh_food", initialFood));
  const [bookings, setBookings] = useState(() => normalizeBookings(readStorage("hh_bookings", [])));
  const [orders, setOrders] = useState(() => normalizeOrders(readStorage("hh_orders", [])));
  const [cart, setCart] = useState(() => normalizeCart(readStorage("hh_cart", [])));
  const [user, setUser] = useState(() => readStorage("hh_user", null));
  const [wishlist, setWishlist] = useState(() => readStorage("hh_wishlist", []));
  const [reviews, setReviews] = useState(() =>
    readStorage("hh_reviews", [
      { id: "rv-1", customer: "Aarav", rating: 5, comment: "Outstanding stay and service." },
      { id: "rv-2", customer: "Sophia", rating: 4, comment: "Excellent dining and room comfort." },
    ])
  );
  const [isDarkMode, setIsDarkMode] = useState(() => readStorage("hh_dark_mode", true));
  const [isLoading, setIsLoading] = useState(false);
  const [toasts, setToasts] = useState([]);

  const sync = (key, value, setter) => {
    setter(value);
    localStorage.setItem(key, JSON.stringify(value));
  };

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    document.body.classList.toggle("dark", isDarkMode);
    document.body.dataset.theme = isDarkMode ? "dark" : "light";
  }, [isDarkMode]);

  const pushToast = (message, type = "info") => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 2600);
  };

  const addRoom = (room) => sync("hh_rooms", [...rooms, room], setRooms);
  const updateRoom = (id, payload) =>
    sync(
      "hh_rooms",
      rooms.map((room) => (room.id === id ? { ...room, ...payload } : room)),
      setRooms
    );
  const deleteRoom = (id) =>
    sync("hh_rooms", rooms.filter((room) => room.id !== id), setRooms);

  const addFood = (item) => sync("hh_food", [...foodMenu, item], setFoodMenu);
  const updateFood = (id, payload) =>
    sync(
      "hh_food",
      foodMenu.map((item) => (item.id === id ? { ...item, ...payload } : item)),
      setFoodMenu
    );
  const deleteFood = (id) =>
    sync("hh_food", foodMenu.filter((item) => item.id !== id), setFoodMenu);

  const addBooking = (booking) =>
    sync(
      "hh_bookings",
      normalizeBookings([
        ...bookings,
        { id: Date.now().toString(), createdAt: new Date().toISOString(), ...booking },
      ]),
      setBookings
    );

  const addToCart = (item) => {
    const exists = cart.find((cartItem) => cartItem.id === item.id);
    const updated = exists
      ? cart.map((cartItem) =>
          cartItem.id === item.id ? { ...cartItem, qty: cartItem.qty + 1 } : cartItem
        )
      : [...cart, { ...item, qty: 1 }];
    sync("hh_cart", updated, setCart);
    pushToast(`${item.name} added to cart`, "success");
  };

  const updateCartQty = (id, qty) => {
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }
    const updated = cart.map((item) => (item.id === id ? { ...item, qty: Math.max(1, qty) } : item));
    sync("hh_cart", updated, setCart);
  };

  const removeFromCart = (id) =>
    sync("hh_cart", cart.filter((item) => item.id !== id), setCart);

  const checkoutOrder = () => {
    if (!cart.length) {
      pushToast("Cart is empty", "error");
      return { ok: false };
    }
    const order = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      items: normalizeCart(cart),
      total: cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    };
    sync("hh_orders", normalizeOrders([...orders, order]), setOrders);
    sync("hh_cart", [], setCart);
    pushToast("Order placed successfully", "success");
    return { ok: true };
  };

  const login = (payload) => {
    sync("hh_user", payload, setUser);
    pushToast(`Welcome ${payload.name}`, "success");
  };

  const logout = () => {
    sync("hh_user", null, setUser);
    pushToast("Logged out", "info");
  };

  const toggleWishlist = (id) => {
    const updated = wishlist.includes(id) ? wishlist.filter((item) => item !== id) : [...wishlist, id];
    sync("hh_wishlist", updated, setWishlist);
    pushToast(wishlist.includes(id) ? "Removed from wishlist" : "Added to wishlist", "info");
  };

  const addReview = (review) => {
    const updated = [...reviews, { id: Date.now().toString(), ...review }];
    sync("hh_reviews", updated, setReviews);
  };

  const toggleTheme = () => {
    const next = !isDarkMode;
    sync("hh_dark_mode", next, setIsDarkMode);
  };

  const revenue = useMemo(() => {
    const bookingRevenue = bookings.reduce((sum, booking) => sum + Number(booking.total || 0), 0);
    const orderRevenue = orders.reduce((sum, order) => sum + Number(order.total || 0), 0);
    return { bookingRevenue, orderRevenue, total: bookingRevenue + orderRevenue };
  }, [bookings, orders]);

  const profile = useMemo(() => {
    return user || { name: "Guest User", email: "guest@hotelhub.com", role: "guest" };
  }, [user]);

  return (
    <AppContext.Provider
      value={{
        rooms,
        foodMenu,
        bookings,
        orders,
        cart,
        user,
        profile,
        wishlist,
        reviews,
        isDarkMode,
        isLoading,
        toasts,
        revenue,
        addRoom,
        updateRoom,
        deleteRoom,
        addFood,
        updateFood,
        deleteFood,
        addBooking,
        addToCart,
        updateCartQty,
        removeFromCart,
        checkoutOrder,
        login,
        logout,
        toggleWishlist,
        addReview,
        toggleTheme,
        setIsLoading,
        pushToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
