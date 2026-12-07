import User from "../models/User.js";

export const register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Check required fields
        if (!email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // Check if user already exists
        const exists = await User.findOne({
            $or: [{ email }, { username }]
        });

        if (exists) {
            return res.status(409).json({
                message: "User already exists"
            });
        }

        // Create new user
        const user = await User.create({
            username,
            email,
            password
        });

        // Return user information
        res.status(201).json({
            _id: user._id,
            username: user.username,
            email: user.email
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};