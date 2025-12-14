const { registerSchema, loginSchema } = require("../schemas/auth.joi");

const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
function generateToken(_id) {
    try {
        return jwt.sign({ _id }, process.env.TOKEN_KEY);
    } catch (error) {
        console.log(error);
        throw new Error("Failed to generate token");
    }
}
async function register(req, res) {
    try {
        const { error } = registerSchema.validate(req.body);
        if (error) {
            return res.status(400).json({ message: error.details[0].message });
        }
        const { name, email, password } = req.body;
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const user = await new User({ name, email, password: hashedPassword }).save()
        const { password: _, __v,  ...userData } = user._doc;
        const token = generateToken(user._id);
        return res.status(200).json({ message: "User registered successfully", user: { ...userData, token } });
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({ message: "User registration failed", error });
    }

}

async function login(req, res) {
    try {
        const { error } = loginSchema.validate(req.body)
        if (error) return res.status(400).json({ message: error.details[0].message })
        const { email, password } = req.body;
        const user = await User.findOne({ email })
        if (!user) return res.status(400).json({ message: "User not found" })
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) return res.status(400).json({ message: "Invalid password" })
        const token = generateToken(user._id);
        const { password: _, __v, ...userData } = user._doc;
        return res.status(200).json({ message: "User logged in successfully", user: { ...userData, token } })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "User login failed", error })
    }
}

async function getMe(req, res) {

    try {
        const id = req.user._id;
        if (!id) return res.status(400).json({ message: "User id not found" })
        const user = await User.findById(id).select("-password")
        return res.status(200).json({ message: "User fetched successfully", user })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "failed to get user", error });
    }
}
module.exports = {
    register,
    login,
    getMe
}