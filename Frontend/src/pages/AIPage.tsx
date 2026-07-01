import { useState } from "react";
import axios from "axios";

interface Vacation {
  id: number;
  destination: string;
  description: string;
  start_date: string;
  end_date: string;
  price: number;
  image_filename: string;
}

interface Recommendation {
  id: number;
  reason: string;
}

function AIPage() {
  const [userMessage, setUserMessage] = useState("");
  const [results, setResults] = useState<{ vacation: Vacation; reason: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!userMessage.trim()) return;
    setLoading(true);
    setError("");
    setResults([]);

    try {
      const stored = localStorage.getItem("user");
      const token = stored ? JSON.parse(stored).token : null;

      const vacationsRes = await axios.get("http://localhost:4000/api/vacations", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const vacations: Vacation[] = vacationsRes.data.vacations || vacationsRes.data;

      const aiRes = await axios.post(
        "http://localhost:4000/api/ai/recommend",
        { userMessage, vacations },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const recommendations: Recommendation[] = aiRes.data.recommendations;

      const matched = recommendations.map((rec) => ({
        vacation: vacations.find((v) => v.id === rec.id)!,
        reason: rec.reason,
      }));

      setResults(matched);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "900px", margin: "0 auto" }}>
      <h1 style={{ color: "#d4a017", marginBottom: "0.5rem" }}>AI Recommendations</h1>
      <p style={{ color: "#ccc", marginBottom: "1.5rem" }}>
        Tell us what kind of vacation you're dreaming of and our AI will find the best matches.
      </p>

      <div style={{ display: "flex", gap: "1rem", marginBottom: "2rem" }}>
        <input
          type="text"
          placeholder='e.g. "I want a tropical beach vacation under $2000"'
          value={userMessage}
          onChange={(e) => setUserMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          style={{
            flex: 1, padding: "0.75rem 1rem", borderRadius: "8px",
            border: "1px solid #444", background: "#1a2a4a", color: "#fff", fontSize: "1rem",
          }}
        />
        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{
            padding: "0.75rem 1.5rem", borderRadius: "8px", border: "none",
            background: "#d4a017", color: "#000", fontWeight: "bold",
            fontSize: "1rem", cursor: loading ? "not-allowed" : "pointer",
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? "Thinking..." : "Ask AI"}
        </button>
      </div>

      {error && <p style={{ color: "#ff6b6b" }}>{error}</p>}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1.5rem" }}>
        {results.map(({ vacation, reason }) => (
          <div key={vacation.id} style={{
            background: "#0d1b2e", borderRadius: "12px", overflow: "hidden",
            border: "1px solid #1e3a5f",
          }}>
            <img
              src={`http://localhost:4000/assets/images/${vacation.image_filename}`}
              alt={vacation.destination}
              style={{ width: "100%", height: "180px", objectFit: "cover" }}
            />
            <div style={{ padding: "1rem" }}>
              <h3 style={{ color: "#d4a017", margin: "0 0 0.5rem" }}>{vacation.destination}</h3>
              <p style={{ color: "#aaa", fontSize: "0.85rem", margin: "0 0 0.5rem" }}>{vacation.description}</p>
              <p style={{ color: "#fff", fontWeight: "bold" }}>${vacation.price}</p>
              <p style={{ color: "#7ec8e3", fontSize: "0.85rem", marginTop: "0.5rem" }}>{reason}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AIPage;