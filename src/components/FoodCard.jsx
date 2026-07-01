import { useApp } from "../context/AppContext";

const FoodCard = ({ item, onAdd }) => {
  const { wishlist, toggleWishlist } = useApp();
  const wished = wishlist.includes(item.id);

  return (
  <article className="card-surface animate-revealUp food-card">
    <img src={item.image} alt={item.name} className="h-44 w-full rounded-xl object-cover" />
    <h3 className="mt-4 text-lg font-semibold">{item.name}</h3>
    <div className="mt-2 flex items-center justify-between text-sm">
      <span>{item.category}</span>
      <span className={item.type === "Veg" ? "text-green-400" : "text-rose-400"}>{item.type}</span>
    </div>
    <div className="mt-4 flex items-center justify-between">
      <p className="font-semibold text-gold-400">₹{item.price}</p>
      <button onClick={onAdd} className="btn-primary text-sm">
        Add to Cart
      </button>
    </div>
    <button className="mt-3 text-xs text-ruby-400" onClick={() => toggleWishlist(item.id)}>
      {wished ? "Remove wishlist" : "Add wishlist"}
    </button>
  </article>
);
};

export default FoodCard;
