import { Request, Response, NextFunction } from "express";
import { getDatabaseAnswer } from "../4-services/mcp";

export async function askDatabase(req: Request, res: Response, next: NextFunction) {
    try {
        const { question } = req.body;

        if (!question || typeof question !== "string") {
            res.status(400).json({ message: "Question is required." });
            return;
        }

        const result = await getDatabaseAnswer(question);
        res.status(200).json(result);
    } catch (err) {
        next(err);
    }
}