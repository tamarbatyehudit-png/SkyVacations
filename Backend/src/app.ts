import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import vacationsRouter from "./routes/vacationsRoutes";
import authRouter from "./routes/authRoutes";
import userRouter from "./routes/userRoutes";
import likesRouter from "./routes/likesRoutes";
import reportsRouter from "./routes/reportsRoutes";
import aiRouter from "./routes/aiRoutes";
import mcpRoutes from "./6-routes/mcp";

dotenv.config();

const app = express();

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

app.use("/assets/images", express.static(path.join(__dirname, "../assets/images")));

app.use("/api/mcp", mcpRoutes);
app.use("/api/auth", authRouter);
app.use("/api/vacations", vacationsRouter);
app.use("/api/likes", likesRouter);
app.use("/api/reports", reportsRouter);
app.use("/api/ai", aiRouter);
app.use("/api/users", userRouter);

app.get("/api/health", (req, res) => {
    res.json({ status: "Backend is running ✅" });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

export default app;