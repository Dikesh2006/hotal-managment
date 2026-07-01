import { useState } from "react";
import { useApp } from "../context/AppContext";

const emptyForm = { name: "", type: "AC", price: 0, capacity: 1, image: "", desc: "" };

const ManageRooms = () => {
  const { rooms, addRoom, updateRoom, deleteRoom } = useApp();
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const submit = (event) => {
    event.preventDefault();
    if (editingId) {
      updateRoom(editingId, form);
      setEditingId(null);
    } else {
      addRoom({ id: Date.now().toString(), ...form });
    }
    setForm(emptyForm);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={submit} className="card-surface space-y-3">
        <h2 className="text-xl font-semibold">{editingId ? "Edit Room" : "Add Room"}</h2>
        <input className="input-luxe" placeholder="Room Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input className="input-luxe" placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} required />
        <textarea className="input-luxe" placeholder="Description" value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} required />
        <div className="grid gap-3 sm:grid-cols-3">
          <select className="input-luxe" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
            <option>AC</option>
            <option>Non AC</option>
          </select>
          <input className="input-luxe" type="number" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
          <input className="input-luxe" type="number" placeholder="Capacity" value={form.capacity} onChange={(e) => setForm({ ...form, capacity: Number(e.target.value) })} />
        </div>
        <button className="btn-primary" type="submit">Save Room</button>
      </form>
      <div className="grid gap-4">
        {rooms.map((room) => (
          <article key={room.id} className="card-surface flex flex-wrap justify-between gap-3">
            <div>
              <h3 className="font-semibold">{room.name}</h3>
              <p className="text-sm text-slate-300">₹{room.price} | {room.type}</p>
            </div>
            <div className="flex gap-2">
              <button className="rounded bg-luxe-800 px-3 py-1" onClick={() => { setEditingId(room.id); setForm(room); }}>Edit</button>
              <button className="rounded bg-rose-900/70 px-3 py-1" onClick={() => deleteRoom(room.id)}>Delete</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default ManageRooms;
