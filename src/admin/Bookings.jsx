import { useApp } from "../context/AppContext";

const Bookings = () => {
  const { bookings } = useApp();

  return (
    <div className="card-surface">
      <h2 className="text-xl font-semibold">Manage Bookings</h2>
      <div className="mt-4 overflow-x-auto">
        {bookings.length === 0 && <p className="text-slate-300">No bookings yet.</p>}
        {bookings.length > 0 && <table className="w-full text-left text-sm">
          <thead className="text-gold-400">
            <tr>
              <th className="p-2">Room</th>
              <th className="p-2">Check-In</th>
              <th className="p-2">Check-Out</th>
              <th className="p-2">Guests</th>
              <th className="p-2">Total</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id} className="border-t border-ruby-500/20">
                <td className="p-2">{booking.roomName}</td>
                <td className="p-2">{booking.checkIn}</td>
                <td className="p-2">{booking.checkOut}</td>
                <td className="p-2">{booking.guests}</td>
                <td className="p-2 text-ruby-300">₹{booking.total}</td>
              </tr>
            ))}
          </tbody>
        </table>}
      </div>
    </div>
  );
};

export default Bookings;
