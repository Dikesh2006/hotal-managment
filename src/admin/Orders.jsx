import { useApp } from "../context/AppContext";

const Orders = () => {
  const { orders } = useApp();

  return (
    <div className="card-surface">
      <h2 className="text-xl font-semibold">View Orders</h2>
      <div className="mt-4 overflow-x-auto">
        {orders.length === 0 && <p className="text-slate-300">No orders placed yet.</p>}
        {orders.length > 0 && <table className="w-full text-left text-sm">
          <thead className="text-gold-400">
            <tr>
              <th className="p-2">Order ID</th>
              <th className="p-2">Date</th>
              <th className="p-2">Items</th>
              <th className="p-2">Total</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-t border-ruby-500/20">
                <td className="p-2">{order.id}</td>
                <td className="p-2">{new Date(order.createdAt).toLocaleDateString()}</td>
                <td className="p-2">{Array.isArray(order.items) ? order.items.length : 0}</td>
                <td className="p-2 text-ruby-300">₹{order.total}</td>
              </tr>
            ))}
          </tbody>
        </table>}
      </div>
    </div>
  );
};

export default Orders;
