import express, { Request, Response } from "express";
import authMiddleware, { AuthRequest } from "../middleware/authMiddleware";

const router = express.Router();

router.get("/me", authMiddleware, (req: Request, res: Response) => {
    const authReq = req as AuthRequest;
    res.json({ user: authReq.user });
});

export default router;