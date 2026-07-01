import { useState } from "react";
import { useApp } from "../context/AppContext";
import PageContainer from "../components/PageContainer";
import LoadingSpinner from "../components/LoadingSpinner";

const Cart = () => {
  const { cart, updateCartQty, removeFromCart, checkoutOrder } = useApp();
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const handleCheckout = async () => {
    setIsPlacingOrder(true);
    await new Promise((resolve) => {
      window.setTimeout(resolve, 500);
    });
    checkoutOrder();
    setIsPlacingOrder(false);
  };

  return (
    <PageContainer title="Food Cart">
      <div className="mt-8 space-y-4">
        {cart.length === 0 && <div className="glass-surface p-5 text-sm text-slate-300">Your cart is empty.</div>}
        {cart.map((item) => (
          <article key={item.id} className="card-surface flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-sm text-slate-300">₹{item.price}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => updateCartQty(item.id, item.qty - 1)} className="rounded bg-luxe-800 px-3 py-1">
                -
              </button>
              <span>{item.qty}</span>
              <button onClick={() => updateCartQty(item.id, item.qty + 1)} className="rounded bg-luxe-800 px-3 py-1">
                +
              </button>
              <button onClick={() => removeFromCart(item.id)} className="rounded bg-rose-900/60 px-3 py-1 text-white">
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-8 card-surface">
        <p className="text-xl font-semibold">Total Bill: ₹{total}</p>
        <button className="btn-primary mt-4" onClick={handleCheckout} disabled={!cart.length || isPlacingOrder}>
          {isPlacingOrder ? "Processing..." : "Place Order"}
        </button>
        {isPlacingOrder && <LoadingSpinner />}
      </div>
    </PageContainer>
  );
};

export default Cart;
