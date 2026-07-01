import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import PageContainer from "../components/PageContainer";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    login({ name, email, role: "user" });
    navigate("/");
  };

  return (
    <PageContainer title="Register">
      <form className="mx-auto max-w-md card-surface" onSubmit={handleSubmit}>
        <h1 className="text-2xl font-bold text-gold-400">Register</h1>
        <div className="mt-5 space-y-4">
          <input
            className="input-luxe"
            required
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className="input-luxe"
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="input-luxe"
            type="password"
            required
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="btn-primary w-full" type="submit">
            Register
          </button>
          <p className="text-sm text-slate-300">
            Already have account?{" "}
            <Link to="/login" className="text-ruby-400">
              Login
            </Link>
          </p>
        </div>
      </form>
    </PageContainer>
  );
};

export default Register;
