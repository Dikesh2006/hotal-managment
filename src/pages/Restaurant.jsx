import { useMemo, useState } from "react";
import FoodCard from "../components/FoodCard";
import { useApp } from "../context/AppContext";
import PageContainer from "../components/PageContainer";

const Restaurant = () => {
  const { foodMenu, addToCart } = useApp();
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");

  const filtered = useMemo(() => {
    return foodMenu.filter((item) => {
      const byName = item.name.toLowerCase().includes(query.toLowerCase());
      const byType = type === "All" || item.type === type;
      return byName && byType;
    });
  }, [foodMenu, query, type]);

  return (
    <PageContainer title="Restaurant Menu" subtitle="Explore starters, main course, and desserts with veg/non-veg choices.">
      <div className="glass-surface grid gap-4 p-5 md:grid-cols-2">
        <input className="input-luxe" placeholder="Search food" value={query} onChange={(event) => setQuery(event.target.value)} />
        <select className="input-luxe" value={type} onChange={(event) => setType(event.target.value)}>
          <option>All</option>
          <option>Veg</option>
          <option>Non Veg</option>
        </select>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => (
          <FoodCard key={item.id} item={item} onAdd={() => addToCart(item)} />
        ))}
      </div>
    </PageContainer>
  );
};

export default Restaurant;
