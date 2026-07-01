import express, { Response } from "express";
import db from "../config/db";
import authMiddleware, { AuthRequest } from "../middleware/authMiddleware";
import adminMiddleware from "../middleware/adminMiddleware";

const router = express.Router();

// JSON report for chart
router.get("/", authMiddleware, adminMiddleware, async (req: AuthRequest, res: Response) => {
    try {
        const [rows]: any = await db.query(`
            SELECT 
                v.destination,
                COUNT(l.user_id) AS likesCount
            FROM vacations v
            LEFT JOIN likes l ON v.id = l.vacation_id
            GROUP BY v.id, v.destination
            ORDER BY v.destination ASC
        `);

        res.json(rows);
    } catch (error) {
        console.error("Report fetch error:", error);
        res.status(500).json({ message: "Server error" });
    }
});

// CSV download
router.get("/csv", authMiddleware, adminMiddleware, async (req: AuthRequest, res: Response) => {
    try {
        const [rows]: any = await db.query(`
            SELECT 
                v.destination,
                COUNT(l.user_id) AS likesCount
            FROM vacations v
            LEFT JOIN likes l ON v.id = l.vacation_id
            GROUP BY v.id, v.destination
            ORDER BY v.destination ASC
        `);

        let csv = "destination,likesCount\n";

        rows.forEach((row: any) => {
            csv += `"${row.destination}",${row.likesCount}\n`;
        });

        res.header("Content-Type", "text/csv");
        res.attachment("vacations-likes-report.csv");
        res.send(csv);
    } catch (error) {
        console.error("CSV export error:", error);
        res.status(500).json({ message: "Server error" });
    }
});

export default router;