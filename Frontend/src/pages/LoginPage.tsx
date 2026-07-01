import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { loginUser } from "../services/authService";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (form.password.length < 4) {
      setError("Password must be at least 4 characters");
      return;
    }

    try {
      const user = await loginUser(form);
      login(user);
      navigate("/vacations");
    } catch (err: any) {
      setError(err.response?.data?.message || "Invalid email or password");
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#081221",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "#102544",
          padding: "2rem",
          borderRadius: "18px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
          border: "1px solid #1f3d68",
        }}
      >
        <h1 style={{ color: "#d4a017", marginBottom: "0.5rem", textAlign: "center" }}>
          Welcome Back
        </h1>
        <p style={{ color: "#b8c4d6", textAlign: "center", marginBottom: "1.5rem" }}>
          Log in to continue to SkyVacations
        </p>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            style={{
              padding: "0.9rem 1rem",
              borderRadius: "10px",
              border: "1px solid #35527c",
              background: "#0b1a2f",
              color: "#fff",
              fontSize: "1rem",
            }}
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            style={{
              padding: "0.9rem 1rem",
              borderRadius: "10px",
              border: "1px solid #35527c",
              background: "#0b1a2f",
              color: "#fff",
              fontSize: "1rem",
            }}
          />

          {error && <p style={{ color: "#ff6b6b", margin: 0 }}>{error}</p>}

          <button
            type="submit"
            style={{
              padding: "0.9rem 1rem",
              borderRadius: "10px",
              border: "none",
              background: "#d4a017",
              color: "#081221",
              fontWeight: "bold",
              fontSize: "1rem",
              cursor: "pointer",
            }}
          >
            Login
          </button>
        </form>

        <p style={{ color: "#b8c4d6", marginTop: "1.25rem", textAlign: "center" }}>
          Don&apos;t have an account?{" "}
          <Link to="/register" style={{ color: "#d4a017", textDecoration: "none", fontWeight: 600 }}>
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}