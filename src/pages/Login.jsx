import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import PageContainer from "../components/PageContainer";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    login({ name: email.split("@")[0], email, role: "user" });
    navigate("/");
  };

  return (
    <PageContainer title="Login">
      <form className="mx-auto max-w-md card-surface" onSubmit={handleSubmit}>
        <h1 className="text-2xl font-bold text-gold-400">Login</h1>
        <div className="mt-5 space-y-4">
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
            Login
          </button>
          <p className="text-sm text-slate-300">
            New user?{" "}
            <Link to="/register" className="text-ruby-400">
              Register here
            </Link>
          </p>
        </div>
      </form>
    </PageContainer>
  );
};

export default Login;
