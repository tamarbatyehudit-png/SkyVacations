import { Response, NextFunction } from "express";
import { AuthRequest } from "./authMiddleware";

const adminMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
        return res.status(401).json({ message: "Unauthorized" });
    }

    if (req.user.role !== "admin") {
        return res.status(403).json({ message: "Access denied: admin only" });
    }

    next();
};

export default adminMiddleware;