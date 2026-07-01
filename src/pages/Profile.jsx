import PageContainer from "../components/PageContainer";
import { useApp } from "../context/AppContext";

const Profile = () => {
  const { profile, bookings, orders, wishlist } = useApp();

  return (
    <PageContainer title="User Profile" subtitle="Account details and activity history">
      <div className="grid gap-6 lg:grid-cols-3">
        <article className="card-surface lg:col-span-1">
          <h2 className="text-xl font-semibold text-gold-400">{profile.name}</h2>
          <p className="mt-2 text-sm text-slate-300">{profile.email}</p>
          <p className="text-sm text-slate-400 capitalize">{profile.role}</p>
          <p className="mt-3 text-sm text-ruby-300">Wishlist items: {wishlist.length}</p>
        </article>
        <article className="card-surface lg:col-span-2">
          <h3 className="text-lg font-semibold">Booking History</h3>
          <div className="mt-3 space-y-2">
            {bookings.length === 0 && <p className="text-sm text-slate-300">No bookings yet.</p>}
            {bookings.slice(-5).reverse().map((booking) => (
              <div key={booking.id} className="rounded-xl bg-luxe-800 p-3 text-sm">
                {booking.roomName} | {booking.checkIn} to {booking.checkOut} | ₹{booking.total}
              </div>
            ))}
          </div>
          <h3 className="mt-6 text-lg font-semibold">Order History</h3>
          <div className="mt-3 space-y-2">
            {orders.length === 0 && <p className="text-sm text-slate-300">No orders yet.</p>}
            {orders.slice(-5).reverse().map((order) => (
              <div key={order.id} className="rounded-xl bg-luxe-800 p-3 text-sm">
                Order {order.id} | Items: {order.items.length} | ₹{order.total}
              </div>
            ))}
          </div>
        </article>
      </div>
    </PageContainer>
  );
};

export default Profile;
