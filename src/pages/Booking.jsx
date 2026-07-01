import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";
import { useApp } from "../context/AppContext";
import PageContainer from "../components/PageContainer";

const Booking = () => {
  const { rooms, addBooking, pushToast } = useApp();
  const [searchParams] = useSearchParams();
  const roomFromQuery = searchParams.get("room");
  const initialRoomId = rooms.some((room) => room.id === roomFromQuery) ? roomFromQuery : rooms[0]?.id || "";
  const [form, setForm] = useState({
    roomId: initialRoomId,
    checkIn: "",
    checkOut: "",
    guests: 1,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedRoom = useMemo(() => rooms.find((room) => room.id === form.roomId), [rooms, form.roomId]);
  const today = new Date().toISOString().split("T")[0];

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!selectedRoom) {
      pushToast("Please select a valid room", "error");
      return;
    }
    if (!form.checkIn || !form.checkOut) {
      pushToast("Please select check-in and check-out dates", "error");
      return;
    }
    if (new Date(form.checkOut) <= new Date(form.checkIn)) {
      pushToast("Check-out must be after check-in", "error");
      return;
    }
    if (form.guests < 1 || form.guests > selectedRoom.capacity) {
      pushToast(`Guests must be between 1 and ${selectedRoom.capacity} for this room`, "error");
      return;
    }

    setIsSubmitting(true);
    const nights =
      Math.max(
        1,
        Math.ceil((new Date(form.checkOut).getTime() - new Date(form.checkIn).getTime()) / 86400000)
      ) || 1;

    await new Promise((resolve) => {
      window.setTimeout(resolve, 600);
    });

    addBooking({
      ...form,
      guests: Number(form.guests),
      roomName: selectedRoom.name,
      total: selectedRoom.price * nights,
    });
    pushToast("Booking confirmed", "success");
    setForm((prev) => ({ ...prev, checkIn: "", checkOut: "", guests: 1 }));
    setIsSubmitting(false);
  };

  return (
    <PageContainer title="Book Your Stay">
      <form className="mx-auto max-w-2xl card-surface space-y-4" onSubmit={handleSubmit}>
        <h1 className="text-2xl font-bold text-gold-400">Book Your Stay</h1>
        <select
          className="input-luxe"
          value={form.roomId}
          onChange={(e) => setForm({ ...form, roomId: e.target.value })}
        >
          {rooms.map((room) => (
            <option key={room.id} value={room.id}>
              {room.name} - ₹{room.price}
            </option>
          ))}
        </select>
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            type="date"
            required
            className="input-luxe"
            value={form.checkIn}
            min={today}
            onChange={(e) => setForm({ ...form, checkIn: e.target.value })}
          />
          <input
            type="date"
            required
            className="input-luxe"
            value={form.checkOut}
            min={form.checkIn || today}
            onChange={(e) => setForm({ ...form, checkOut: e.target.value })}
          />
        </div>
        <input
          type="number"
          min="1"
          max={selectedRoom?.capacity || 10}
          className="input-luxe"
          value={form.guests}
          onChange={(e) => setForm({ ...form, guests: Number(e.target.value) })}
        />
        <p className="text-sm text-slate-300">Max guests for this room: {selectedRoom?.capacity || "-"}</p>
        <button className="btn-primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Processing..." : "Confirm Booking"}
        </button>
        {isSubmitting && <LoadingSpinner />}
      </form>
    </PageContainer>
  );
};

export default Booking;
