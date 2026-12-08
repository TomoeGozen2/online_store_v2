
import express from 'express'
import { register, login } from "../controllers/authController.js"
import jwt from "jsonwebtoken"

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

export const protect = (req, res, next) => {

    const header = req.headers.authorization;

    // Check if token exists
    if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "No token provided"
        });
    }

    const token = header.split(" ")[1];

    try {
        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Attach decoded user information to request
        req.user = decoded;

        next();

    } catch (err) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

export default router;
