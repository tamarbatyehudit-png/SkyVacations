import express, { Response } from "express";
import db from "../config/db";
import authMiddleware, { AuthRequest } from "../middleware/authMiddleware";

const router = express.Router();

// Add like
router.post("/:vacationId", authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user.id;
        const vacationId = Number(req.params.vacationId);

        const [existing]: any = await db.query(
            "SELECT * FROM likes WHERE user_id = ? AND vacation_id = ?",
            [userId, vacationId]
        );

        if (existing.length > 0) {
            return res.status(400).json({ message: "Vacation already liked" });
        }

        await db.query(
            "INSERT INTO likes (user_id, vacation_id) VALUES (?, ?)",
            [userId, vacationId]
        );

        res.status(201).json({ message: "Like added" });
    } catch (error) {
        console.error("Add like error:", error);
        res.status(500).json({ message: "Server error" });
    }
});

// Remove like
router.delete("/:vacationId", authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user.id;
        const vacationId = Number(req.params.vacationId);

        await db.query(
            "DELETE FROM likes WHERE user_id = ? AND vacation_id = ?",
            [userId, vacationId]
        );

        res.json({ message: "Like removed" });
    } catch (error) {
        console.error("Remove like error:", error);
        res.status(500).json({ message: "Server error" });
    }
});

export default router;