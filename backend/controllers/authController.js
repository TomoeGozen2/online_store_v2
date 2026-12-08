
import User from "../models/User.js";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
    try {
        //user information from the requests body
        const { username, email, password } = req.body;
        //this validates the information if any of these are missing
        //server status 400 stops it from running
        if (!username || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }
        //findOne searches the database for something that matches it
        const exists = await User.findOne({
            //$or Mongodb operator one must match
            //so email or username matches
            $or: [{ email }, { username }]
        });
        //if the email or username exists already return the message
        if (exists) {
            return res.status(409).json({
                message: "User already exists"
            });
        }
        //creates the user document in mongodb
        const user = await User.create({
            username,
            email,
            password
        });
        //if the registration works sever responds 201. 201 means the response was created
        //this creates the new user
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
//this is to create a new account
export const login = async (req, res) => {
    //if something dosent work jump to teh catch block
    try {
        //get the email and password from the body in postman
        const email = req.body.email;
        const password = req.body.password;
        //if the email or password arent there send message
        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const user = await User.findOne({ email });
        //if the user dosent exist or the password dosent exist send message
        //important to not say which dosent work
        if (!user || !(await user.matchPassword(password))) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }
        //a json webtoken is a way to send secure infromation as a json object
        //this takes the user info makes it a scrambled message and sends it
        //.sign() creates the webtoke i think
        const token = jwt.sign(
            //info stored in the webtoken
            { _id: user._id, username: user.username },
            //secret key for the token
            process.env.JWT_SECRET,
            { expiresIn: "2h" }
        );

        res.json({
            token,
            user: {
                _id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};
    //getMe gets info from the authenticated user

export const getMe = async (req, res) => {
     try {
        //.select('password) tells mongodb to not select the password from the req.user
        //but yeah this finds the user by their id
            const user = await User.findById(req.user._id).select("-password");
                if (!user) return res.status(404).json({ message: "User not found" });
                    res.json(user);

                  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const logout = (req, res) => {
    res.json({ message: "Logged out" });
    };
