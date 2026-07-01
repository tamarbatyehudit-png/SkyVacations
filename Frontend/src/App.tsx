import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import VacationsPage from "./pages/VacationsPage";
import AdminPage from "./pages/AdminPage";
import AddVacationPage from "./pages/AddVacationPage";
import EditVacationPage from "./pages/EditVacationPage";
import ReportsPage from "./pages/ReportsPage";
import AIPage from "./pages/AIPage";
import MCPPage from "./pages/MCPPage";
import AboutPage from "./pages/AboutPage";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/vacations" element={<VacationsPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/vacations/add" element={<AddVacationPage />} />
        <Route path="/vacations/edit/:id" element={<EditVacationPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/ai" element={<AIPage />} />
        <Route path="/mcp" element={<MCPPage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </>
  );
}