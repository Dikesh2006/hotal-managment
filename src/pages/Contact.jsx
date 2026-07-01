import { useState } from "react";
import PageContainer from "../components/PageContainer";
import { useApp } from "../context/AppContext";

const Contact = () => {
  const { pushToast } = useApp();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (form.name.trim().length < 3) nextErrors.name = "Name must be at least 3 characters.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = "Enter a valid email.";
    if (form.message.trim().length < 10) nextErrors.message = "Message must be at least 10 characters.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    pushToast("Message sent successfully", "success");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <PageContainer title="Contact Us">
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <form className="card-surface space-y-4" onSubmit={submit}>
          <input className="input-luxe" placeholder="Full Name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
          {errors.name && <p className="text-xs text-red-400">{errors.name}</p>}
          <input className="input-luxe" placeholder="Email Address" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
          {errors.email && <p className="text-xs text-red-400">{errors.email}</p>}
          <textarea className="input-luxe h-32" placeholder="Message" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} />
          {errors.message && <p className="text-xs text-red-400">{errors.message}</p>}
          <button type="submit" className="btn-primary">Send Message</button>
        </form>
        <div className="glass-surface flex min-h-72 items-center justify-center">
          <p className="text-slate-300">Google Map Placeholder</p>
        </div>
      </div>
    </PageContainer>
  );
};

export default Contact;
