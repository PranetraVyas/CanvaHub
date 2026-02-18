import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const register = async (req, res) => {
    try{
        const {name, email, password} = req.body;
        const existingUser = await User.findOne({email});
        if(existingUser)
            return res.status(400).json({message: "User exist"});

        const hased = await bcrypt.hash(password, 10);
        const user = await User.create({
            name,
            email,
            password: hased,
        });
        res.status(201).json({message: "User created"});
    } catch(err){
        res.status(500).json({message: "registration error"});
    }
};

export const login = async (req, res) => {
    const {email, password} = req.body;

    const user = await User.findOne({email});
    if (!user) return res.status(400).json({message: "Invalid"});

    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch) return res.status(400).json({message: "Invalid"});

    const accessToken = jwt.sign(
        {id: user._id},
        process.env.JWT_SECRET,
        {expiresIn: "15m"}
    );

    const refreshToken = jwt.sign(
        {id: user._id},
        process.env.JWT_REFERESH_SECRET,
        {expiresIn: "7d"}
    );

    user.refreshToken = refreshToken;
    await user.save();

    res.json({accessToken, refreshToken});
};


