import { useState } from "react";
import { useApp } from "../context/AppContext";

const Footer = () => {
  const { pushToast } = useApp();
  const [email, setEmail] = useState("");

  return (
    <footer className="border-t border-ruby-500/20 bg-luxe-900">
      <div className="section-container py-10 text-center">
        <h3 className="text-xl font-bold text-gold-400">HotelHub Manager</h3>
        <p className="mt-2 text-sm text-slate-300">Premium hospitality and fine dining management platform.</p>
        <form
          className="mx-auto mt-5 flex max-w-xl flex-wrap items-center justify-center gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            pushToast("Subscribed to newsletter", "success");
            setEmail("");
          }}
        >
          <input className="input-luxe max-w-xs" placeholder="Subscribe with your email" required value={email} onChange={(event) => setEmail(event.target.value)} type="email" />
          <button className="btn-primary">Subscribe</button>
        </form>
        <p className="mt-4 text-xs text-slate-400">© 2026 HotelHub Manager. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
