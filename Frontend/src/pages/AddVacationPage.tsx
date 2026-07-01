import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { addVacation } from "../services/vacationService";

export default function AddVacationPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    destination: "",
    description: "",
    start_date: "",
    end_date: "",
    price: "",
  });
  const [image, setImage] = useState<File | null>(null);
  const [error, setError] = useState("");

  if (!user || user.role !== "admin") {
    navigate("/vacations");
    return null;
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const today = new Date().toISOString().split("T")[0];
    if (form.start_date < today) return setError("Start date cannot be in the past.");
    if (form.end_date < form.start_date) return setError("End date cannot be before start date.");
    const price = parseFloat(form.price);
    if (isNaN(price) || price < 0) return setError("Price cannot be negative.");
    if (price > 10000) return setError("Price cannot exceed $10,000.");
    if (!image) return setError("Please upload an image.");

    try {
      const formData = new FormData();
      formData.append("destination", form.destination);
      formData.append("description", form.description);
      formData.append("start_date", form.start_date);
      formData.append("end_date", form.end_date);
      formData.append("price", form.price);
      formData.append("image", image);

      await addVacation(formData);
      navigate("/vacations");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to add vacation.");
    }
  }

  const inputStyle = {
    padding: "0.9rem 1rem",
    borderRadius: "10px",
    border: "1px solid #35527c",
    background: "#0b1a2f",
    color: "#fff",
    fontSize: "1rem",
    width: "100%",
  };

  return (
    <div style={{ minHeight: "100vh", background: "#081221", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
      <div style={{ width: "100%", maxWidth: "520px", background: "#102544", padding: "2rem", borderRadius: "18px", border: "1px solid #1f3d68" }}>
        <h1 style={{ color: "#d4a017", marginBottom: "1.5rem", textAlign: "center" }}>Add Vacation</h1>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <input name="destination" placeholder="Destination" value={form.destination} onChange={handleChange} required style={inputStyle} />
          <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} required rows={3}
            style={{ ...inputStyle, resize: "vertical" }} />
          <label style={{ color: "#b8c4d6", fontSize: "0.9rem" }}>Start Date</label>
          <input name="start_date" type="date" value={form.start_date} onChange={handleChange} required style={inputStyle} />
          <label style={{ color: "#b8c4d6", fontSize: "0.9rem" }}>End Date</label>
          <input name="end_date" type="date" value={form.end_date} onChange={handleChange} required style={inputStyle} />
          <input name="price" type="number" placeholder="Price (max $10,000)" value={form.price} onChange={handleChange} required min="0" max="10000" style={inputStyle} />
          <label style={{ color: "#b8c4d6", fontSize: "0.9rem" }}>Vacation Image</label>
          <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files?.[0] || null)} required style={{ ...inputStyle, padding: "0.6rem" }} />

          {error && <p style={{ color: "#ff6b6b", margin: 0 }}>{error}</p>}

          <div style={{ display: "flex", gap: "1rem" }}>
            <button type="button" onClick={() => navigate("/vacations")}
              style={{ flex: 1, padding: "0.9rem", borderRadius: "10px", border: "1px solid #35527c", background: "transparent", color: "#b8c4d6", fontSize: "1rem", cursor: "pointer" }}>
              Cancel
            </button>
            <button type="submit"
              style={{ flex: 1, padding: "0.9rem", borderRadius: "10px", border: "none", background: "#d4a017", color: "#081221", fontWeight: "bold", fontSize: "1rem", cursor: "pointer" }}>
              Add Vacation
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}