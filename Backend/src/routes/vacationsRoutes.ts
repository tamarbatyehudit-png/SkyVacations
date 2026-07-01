import express, { Response } from "express";
import db from "../config/db";
import authMiddleware, { AuthRequest } from "../middleware/authMiddleware";
import adminMiddleware from "../middleware/adminMiddleware";
import upload from "../middleware/uploadMiddleware";
import fs from "fs";
import path from "path";

const router = express.Router();

// Logged-in users: get vacations with likes info
router.get("/", authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user.id;

        const [vacations]: any = await db.query(
            `
            SELECT 
                v.*,
                COUNT(l.user_id) AS likesCount,
                MAX(CASE WHEN l.user_id = ? THEN 1 ELSE 0 END) AS isLiked
            FROM vacations v
            LEFT JOIN likes l ON v.id = l.vacation_id
            GROUP BY v.id
            ORDER BY v.start_date ASC
            `,
            [userId]
        );

        res.json(vacations);
    } catch (error) {
        console.error("Error fetching vacations:", error);
        res.status(500).json({ message: "Server error" });
    }
});

// Admin: add vacation
router.post(
    "/",
    authMiddleware,
    adminMiddleware,
    upload.single("image"),
    async (req: AuthRequest, res: Response) => {
        try {
            const { destination, description, start_date, end_date, price } = req.body;
            const image = req.file;

            if (!destination || !description || !start_date || !end_date || !price || !image) {
                return res.status(400).json({ message: "All fields are required" });
            }

            const numericPrice = Number(price);
            if (numericPrice < 0 || numericPrice > 10000) {
                return res.status(400).json({ message: "Price must be between 0 and 10000" });
            }

            const today = new Date().toISOString().split("T")[0];
            if (start_date < today || end_date < today) {
                return res.status(400).json({ message: "Past dates are not allowed" });
            }

            if (end_date < start_date) {
                return res.status(400).json({ message: "End date cannot be earlier than start date" });
            }

            const [result]: any = await db.query(
                `
                INSERT INTO vacations (destination, description, start_date, end_date, price, image_filename)
                VALUES (?, ?, ?, ?, ?, ?)
                `,
                [destination, description, start_date, end_date, numericPrice, image.filename]
            );

            res.status(201).json({
                message: "Vacation added successfully",
                vacationId: result.insertId
            });
        } catch (error) {
            console.error("Add vacation error:", error);
            res.status(500).json({ message: "Server error" });
        }
    }
);

// Admin: edit vacation
router.put(
    "/:id",
    authMiddleware,
    adminMiddleware,
    upload.single("image"),
    async (req: AuthRequest, res: Response) => {
        try {
            const vacationId = Number(req.params.id);
            const { destination, description, start_date, end_date, price } = req.body;
            const newImage = req.file;

            if (!destination || !description || !start_date || !end_date || !price) {
                return res.status(400).json({ message: "All fields are required except image" });
            }

            const numericPrice = Number(price);
            if (numericPrice < 0 || numericPrice > 10000) {
                return res.status(400).json({ message: "Price must be between 0 and 10000" });
            }

            if (end_date < start_date) {
                return res.status(400).json({ message: "End date cannot be earlier than start date" });
            }

            const [existingRows]: any = await db.query(
                "SELECT * FROM vacations WHERE id = ?",
                [vacationId]
            );

            if (existingRows.length === 0) {
                return res.status(404).json({ message: "Vacation not found" });
            }

            const existingVacation = existingRows[0];
            let imageFilename = existingVacation.image_filename;

            if (newImage) {
                imageFilename = newImage.filename;

                const oldImagePath = path.join(__dirname, "../../assets/images", existingVacation.image_filename);
                if (fs.existsSync(oldImagePath)) {
                    fs.unlinkSync(oldImagePath);
                }
            }

            await db.query(
                `
                UPDATE vacations
                SET destination = ?, description = ?, start_date = ?, end_date = ?, price = ?, image_filename = ?
                WHERE id = ?
                `,
                [destination, description, start_date, end_date, numericPrice, imageFilename, vacationId]
            );

            res.json({ message: "Vacation updated successfully" });
        } catch (error) {
            console.error("Update vacation error:", error);
            res.status(500).json({ message: "Server error" });
        }
    }
);

// Admin: delete vacation
router.delete(
    "/:id",
    authMiddleware,
    adminMiddleware,
    async (req: AuthRequest, res: Response) => {
        try {
            const vacationId = Number(req.params.id);

            const [existingRows]: any = await db.query(
                "SELECT * FROM vacations WHERE id = ?",
                [vacationId]
            );

            if (existingRows.length === 0) {
                return res.status(404).json({ message: "Vacation not found" });
            }

            const vacation = existingRows[0];
            const imagePath = path.join(__dirname, "../../assets/images", vacation.image_filename);

            await db.query("DELETE FROM vacations WHERE id = ?", [vacationId]);

            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }

            res.json({ message: "Vacation deleted successfully" });
        } catch (error) {
            console.error("Delete vacation error:", error);
            res.status(500).json({ message: "Server error" });
        }
    }
);

export default router;