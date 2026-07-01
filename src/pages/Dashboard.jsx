import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { gsap } from "gsap";
import Sidebar from "../components/Sidebar";
import { useApp } from "../context/AppContext";

const Dashboard = () => {
  const { revenue, bookings, orders, reviews } = useApp();
  const location = useLocation();
  const cardsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".counter-card", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.15 });
    }, cardsRef);
    return () => ctx.revert();
  }, [revenue.total]);

  return (
    <section className="section-container" ref={cardsRef}>
      <div className="grid gap-6 lg:grid-cols-[250px_1fr]">
        <Sidebar />
        <div>
          <div className="mb-6 grid gap-4 sm:grid-cols-3">
            <article className="card-surface counter-card">
              <p className="text-sm text-slate-300">Room Revenue</p>
              <h3 className="mt-2 text-2xl font-bold text-gold-400">₹{revenue.bookingRevenue}</h3>
            </article>
            <article className="card-surface counter-card">
              <p className="text-sm text-slate-300">Food Revenue</p>
              <h3 className="mt-2 text-2xl font-bold text-gold-400">₹{revenue.orderRevenue}</h3>
            </article>
            <article className="card-surface counter-card">
              <p className="text-sm text-slate-300">Total Revenue</p>
              <h3 className="mt-2 text-2xl font-bold text-gold-400">₹{revenue.total}</h3>
            </article>
          </div>
          {location.pathname === "/dashboard" && (
            <div className="grid gap-5 lg:grid-cols-2">
            <div className="card-surface">
              <h2 className="text-xl font-semibold">Operations Snapshot</h2>
              <p className="mt-2 text-slate-300">Total Bookings: {bookings.length}</p>
              <p className="text-slate-300">Total Orders: {orders.length}</p>
            </div>
            <div className="card-surface">
              <h2 className="text-xl font-semibold">Customer Reviews</h2>
              <div className="mt-2 space-y-2">
                {reviews.slice(-3).reverse().map((review) => (
                  <div key={review.id} className="rounded-lg bg-luxe-800 p-3 text-sm">
                    {review.customer} ({review.rating}/5): {review.comment}
                  </div>
                ))}
              </div>
            </div>
            </div>
          )}
          <div className="mt-6">
            <Outlet />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
