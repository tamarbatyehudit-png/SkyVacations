import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  getVacations,
  likeVacation,
  unlikeVacation,
  deleteVacation,
} from "../services/vacationService";
import type { Vacation } from "../services/vacationService";
import "./VacationsPage.css";

const ITEMS_PER_PAGE = 9;
type FilterType = "all" | "liked" | "active" | "upcoming";

export default function VacationsPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [vacations, setVacations] = useState<Vacation[]>([]);
  const [filter, setFilter] = useState<FilterType>("all");
  const [page, setPage] = useState(1);

  const isAdmin = user?.role === "admin";

  useEffect(() => {
    if (!user) { navigate("/login"); return; }
    getVacations().then(setVacations).catch(console.error);
  }, [user]);

  async function handleLike(id: number, isLiked: number) {
    if (isLiked) {
      await unlikeVacation(id);
    } else {
      await likeVacation(id);
    }
    const updated = await getVacations();
    setVacations(updated);
  }

  async function handleDelete(id: number) {
    if (!window.confirm("Are you sure you want to delete this vacation?")) return;
    await deleteVacation(id);
    const updated = await getVacations();
    setVacations(updated);
  }

  const today = new Date().toISOString().split("T")[0];

  const filtered = vacations.filter((v) => {
    if (isAdmin) return true;
    if (filter === "liked") return v.isLiked === 1;
    if (filter === "active") return v.start_date <= today && v.end_date >= today;
    if (filter === "upcoming") return v.start_date > today;
    return true;
  });

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  function handleFilterChange(f: FilterType) {
    setFilter(f);
    setPage(1);
  }

  return (
    <div className="vacations-page">
      {!isAdmin && (
        <div className="vacations-filters">
          <button className={filter === "all" ? "active" : ""} onClick={() => handleFilterChange("all")}>All Vacations</button>
          <button className={filter === "liked" ? "active" : ""} onClick={() => handleFilterChange("liked")}>My Likes</button>
          <button className={filter === "active" ? "active" : ""} onClick={() => handleFilterChange("active")}>Active Now</button>
          <button className={filter === "upcoming" ? "active" : ""} onClick={() => handleFilterChange("upcoming")}>Upcoming</button>
        </div>
      )}

      <div className="vacations-grid">
        {paginated.map((v) => (
          <div key={v.id} className="vacation-card">
            <div className="card-image">
              <img src={`http://localhost:4000/assets/images/${v.image_filename}`} alt={v.destination} />
            </div>
            <div className="card-body">
              <h2 className="card-destination">{v.destination}</h2>
              <p className="card-description">{v.description}</p>
              <div className="card-dates">
                <span>{new Date(v.start_date).toLocaleDateString()}</span>
                <span> → </span>
                <span>{new Date(v.end_date).toLocaleDateString()}</span>
              </div>
              <div className="card-footer">
                <span className="card-price">${v.price.toLocaleString()}</span>

                {!isAdmin && (
                  <button
                    className={`like-btn ${v.isLiked ? "liked" : ""}`}
                    onClick={() => handleLike(v.id, v.isLiked)}
                  >
                    {v.isLiked ? "♥" : "♡"} {v.likesCount}
                  </button>
                )}

                {isAdmin && (
                  <div className="admin-actions">
                    <button
                      className="edit-btn"
                      onClick={() => navigate(`/vacations/edit/${v.id}`)}
                    >
                      Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(v.id)}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              className={page === i + 1 ? "active" : ""}
              onClick={() => setPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}