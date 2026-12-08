
import express from 'express'
import { register, login, getMe, logout } from "../controllers/authController.js"
import jwt from "jsonwebtoken"

const router = express.Router();

// Authentication routes
//router lets you store the endpoint in another file
//an endpoint is a place a user can send information to and something will happen to it
//here /register is the endpoint path
router.post("/register", register);
//also when someone does POST execute the login function
router.post("/login", login);

// JWT middleware
//creates the protect function middleware
//middleware is what runs between the user sending information and the server sending back information I think something like that
//checks if the json token is valid before letting them access routes
export const protect = (req, res, next) => {
    //stores https header
    const header = req.headers.authorization;
    //checks f the header is missing or nor
    //checks if the header starts with bearer. it should start with bearer
    //startsWith() if it starts with the string
    if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "No token provided"
        });
    }
    //so the token will have a space before it.
    //this stores the toekne and only the token
    const token = header.split(" ")[1];

    try {
        //verify the token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        //takes the decoded user information and attaches it to the user object
        req.user = decoded;

        next();

    } catch (err) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

// Protected routes
//creates a get route that is protected
//middleware runs before the controller this way
router.get("/me", protect, getMe);
router.post("/logout", protect, logout);

export default router;
