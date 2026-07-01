import { useState } from "react";
import { useApp } from "../context/AppContext";

const emptyForm = { name: "", category: "Main Course", type: "Veg", price: 0, image: "" };

const ManageFood = () => {
  const { foodMenu, addFood, updateFood, deleteFood } = useApp();
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const submit = (event) => {
    event.preventDefault();
    if (editingId) {
      updateFood(editingId, form);
      setEditingId(null);
    } else {
      addFood({ id: Date.now().toString(), ...form });
    }
    setForm(emptyForm);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={submit} className="card-surface space-y-3">
        <h2 className="text-xl font-semibold">{editingId ? "Edit Item" : "Add Food Item"}</h2>
        <input className="input-luxe" placeholder="Item Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input className="input-luxe" placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} required />
        <div className="grid gap-3 sm:grid-cols-3">
          <input className="input-luxe" placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
          <select className="input-luxe" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
            <option>Veg</option>
            <option>Non Veg</option>
          </select>
          <input className="input-luxe" type="number" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
        </div>
        <button className="btn-primary" type="submit">Save Item</button>
      </form>
      <div className="grid gap-4">
        {foodMenu.map((item) => (
          <article key={item.id} className="card-surface flex flex-wrap justify-between gap-3">
            <div>
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-sm text-slate-300">{item.type} | ₹{item.price}</p>
            </div>
            <div className="flex gap-2">
              <button className="rounded bg-luxe-800 px-3 py-1" onClick={() => { setEditingId(item.id); setForm(item); }}>Edit</button>
              <button className="rounded bg-rose-900/70 px-3 py-1" onClick={() => deleteFood(item.id)}>Delete</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default ManageFood;
