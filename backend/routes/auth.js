
import express from 'express'
import { register, login, getMe, logout } from "../controllers/authController.js"
import jwt from "jsonwebtoken"

const router = express.Router();

// Authentication routes
router.post("/register", register);
router.post("/login", login);

// JWT middleware
export const protect = (req, res, next) => {

    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "No token provided"
        });
    }

    const token = header.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        next();

    } catch (err) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

// Protected routes
router.get("/me", protect, getMe);
router.post("/logout", protect, logout);

export default router;
