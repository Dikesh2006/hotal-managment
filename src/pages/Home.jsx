import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RoomCard from "../components/RoomCard";
import FoodCard from "../components/FoodCard";
import { useApp } from "../context/AppContext";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  { name: "Anaya", text: "Exceptional stay and world-class service." },
  { name: "Rahul", text: "Food quality and ambiance were truly premium." },
  { name: "Maria", text: "Perfect destination for family vacations." },
];

const Home = () => {
  const { rooms, foodMenu, addToCart } = useApp();
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".hero-title", { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 1 });
      gsap.fromTo(".hero-sub", { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 1, delay: 0.2 });
      gsap.fromTo(".room-card", { y: 24, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.7, stagger: 0.14, scrollTrigger: { trigger: ".rooms-grid", start: "top 80%" },
      });
      gsap.fromTo(".food-card", { y: 24, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.7, stagger: 0.14, scrollTrigger: { trigger: ".foods-grid", start: "top 80%" },
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={heroRef}>
      <section className="section-container text-center">
        <div className="glass-surface p-10">
          <h1 className="hero-title text-4xl font-bold text-gold-400 sm:text-6xl">Luxury Stay Meets Fine Dining</h1>
          <p className="hero-sub mx-auto mt-5 max-w-2xl text-slate-300">
          HotelHub Manager blends elegant accommodation and curated restaurant experience.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/rooms" className="btn-primary">Explore Rooms</Link>
            <Link to="/restaurant" className="rounded-full border border-ruby-500/50 px-5 py-2.5">Discover Menu</Link>
          </div>
        </div>
      </section>

      <section className="section-container pt-0">
        <h2 className="mb-8 text-2xl font-bold">Featured Rooms</h2>
        <div className="rooms-grid grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {rooms.slice(0, 4).map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </section>

      <section className="section-container pt-0">
        <h2 className="mb-8 text-2xl font-bold">Popular Menu</h2>
        <div className="foods-grid grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {foodMenu.slice(0, 4).map((item) => (
            <FoodCard key={item.id} item={item} onAdd={() => addToCart(item)} />
          ))}
        </div>
      </section>

      <section className="section-container pt-0">
        <h2 className="mb-8 text-2xl font-bold">Testimonials</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name} className="card-surface glass-surface">
              <p className="text-slate-200">"{item.text}"</p>
              <h3 className="mt-4 text-gold-400">{item.name}</h3>
            </article>
          ))}
        </div>
      </section>
      <section className="section-container pt-0">
        <h2 className="mb-8 text-2xl font-bold">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <details className="glass-surface p-5"><summary className="cursor-pointer font-semibold">Do you offer same-day booking?</summary><p className="mt-2 text-slate-300">Yes, subject to room availability.</p></details>
          <details className="glass-surface p-5"><summary className="cursor-pointer font-semibold">Can I customize food orders?</summary><p className="mt-2 text-slate-300">Yes, customization options are available for most dishes.</p></details>
        </div>
      </section>
    </div>
  );
};

export default Home;
