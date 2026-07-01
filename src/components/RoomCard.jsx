import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

const RoomCard = ({ room, onBookClick }) => {
  const { wishlist, toggleWishlist } = useApp();
  const wished = wishlist.includes(room.id);

  return (
    <article className="card-surface animate-revealUp room-card">
      <img src={room.image} alt={room.name} className="h-52 w-full rounded-xl object-cover" />
      <h3 className="mt-4 text-xl font-semibold">{room.name}</h3>
      <p className="mt-1 text-sm text-slate-300">{room.desc}</p>
      <div className="mt-4 flex items-center justify-between">
        <p className="text-gold-400">₹{room.price} / night</p>
      <span className="rounded-full bg-luxe-800 px-3 py-1 text-xs">{room.type} | {room.category}</span>
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <Link to={`/booking?room=${room.id}`} className="btn-primary text-sm">Book Now</Link>
        <button className="rounded-full border border-ruby-500/40 px-3 py-2 text-sm" onClick={() => toggleWishlist(room.id)}>
          {wished ? "Wishlisted" : "Wishlist"}
        </button>
        {onBookClick && <button className="rounded-full border border-ruby-500/40 px-3 py-2 text-sm" onClick={onBookClick}>Quick Book</button>}
      </div>
    </article>
  );
};

export default RoomCard;
