import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getVacations } from "../services/vacationService";
import type { Vacation } from "../services/vacationService";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function ReportsPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [vacations, setVacations] = useState<Vacation[]>([]);

  useEffect(() => {
    if (!user || user.role !== "admin") { navigate("/vacations"); return; }
    getVacations().then(setVacations).catch(console.error);
  }, [user]);

  const chartData = vacations.map((v) => ({
    name: v.destination,
    likes: v.likesCount,
  }));

  function downloadCSV() {
    const header = "Destination,Likes";
    const rows = vacations.map((v) => `${v.destination},${v.likesCount}`);
    const csv = [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "vacation-reports.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div style={{ minHeight: "100vh", background: "#081221", padding: "2rem", color: "#fff" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
          <h1 style={{ color: "#d4a017" }}>Vacation Reports</h1>
          <button onClick={downloadCSV}
            style={{ padding: "0.7rem 1.5rem", borderRadius: "10px", border: "none", background: "#d4a017", color: "#081221", fontWeight: "bold", fontSize: "1rem", cursor: "pointer" }}>
            Download CSV
          </button>
        </div>

        <div style={{ background: "#102544", borderRadius: "18px", padding: "2rem", border: "1px solid #1f3d68" }}>
          <h2 style={{ color: "#b8c4d6", marginBottom: "1.5rem", fontSize: "1rem" }}>Likes per Destination</h2>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 80 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f3d68" />
              <XAxis dataKey="name" stroke="#b8c4d6" angle={-35} textAnchor="end" tick={{ fontSize: 12 }} />
              <YAxis stroke="#b8c4d6" allowDecimals={false} />
              <Tooltip contentStyle={{ background: "#102544", border: "1px solid #1f3d68", borderRadius: "8px", color: "#fff" }} />
              <Bar dataKey="likes" fill="#d4a017" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}