import { useMemo, useState } from "react";
import RoomCard from "../components/RoomCard";
import { useApp } from "../context/AppContext";
import PageContainer from "../components/PageContainer";
import LoadingSpinner from "../components/LoadingSpinner";

const Rooms = () => {
  const { rooms, isLoading } = useApp();
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(5000);

  const filtered = useMemo(() => {
    return rooms.filter((room) => {
      const matchName = room.name.toLowerCase().includes(query.toLowerCase());
      const matchType = type === "All" || room.type === type;
      const matchCategory = category === "All" || room.category === category;
      const matchPrice = Number(room.price) <= maxPrice;
      return matchName && matchType && matchCategory && matchPrice;
    });
  }, [rooms, query, type, category, maxPrice]);

  return (
    <PageContainer title="Our Rooms" subtitle="Choose from luxury AC and budget-friendly non-AC rooms.">
      <div className="glass-surface grid gap-4 p-5 md:grid-cols-4">
        <input className="input-luxe" placeholder="Search rooms" value={query} onChange={(event) => setQuery(event.target.value)} />
        <select className="input-luxe" value={type} onChange={(event) => setType(event.target.value)}>
          <option>All</option>
          <option>AC</option>
          <option>Non AC</option>
        </select>
        <select className="input-luxe" value={category} onChange={(event) => setCategory(event.target.value)}>
          <option>All</option>
          <option>Suite</option>
          <option>Family</option>
          <option>Budget</option>
          <option>Premium</option>
        </select>
        <input className="input-luxe" type="range" min="1000" max="5000" step="100" value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} />
      </div>
      <p className="mt-3 text-sm text-slate-300">Max price: ₹{maxPrice}</p>
      {isLoading ? <LoadingSpinner /> : <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </div>}
    </PageContainer>
  );
};

export default Rooms;
