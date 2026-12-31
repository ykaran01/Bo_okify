import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import userModel from "../modules/user.modules.js";

const TOKEN_MAX_AGE = 7 * 24 * 60 * 60 * 1000;

const cookieOptions = () => ({
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/"
});

const publicUser = (user) => ({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role
});

const createToken = (userId) => jwt.sign(
    { sub: userId },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
);

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const signup = async (req, res) => {
    const { name, email, password } = req.body || {};
    const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
    const validPassword = typeof password === "string" &&
        password.length >= 8 &&
        Buffer.byteLength(password, "utf8") <= 72;

    if (
        typeof name !== "string" || !name.trim() ||
        !isValidEmail(normalizedEmail) ||
        !validPassword
    ) {
        return res.status(400).json({
            success: false,
            message: "Name, a valid email, and a password between 8 and 72 bytes are required"
        });
    }

    const existingUser = await userModel.findOne({ email: normalizedEmail });
    if (existingUser) {
        return res.status(409).json({ success: false, message: "An account with this email already exists" });
    }

    let user;
    try {
        user = await userModel.create({
            name: name.trim(),
            email: normalizedEmail,
            password: await bcrypt.hash(password, 12)
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ success: false, message: "An account with this email already exists" });
        }
        throw error;
    }

    res.cookie("token", createToken(user._id.toString()), {
        ...cookieOptions(),
        maxAge: TOKEN_MAX_AGE
    });
    return res.status(201).json({ success: true, user: publicUser(user) });
};

const login = async (req, res) => {
    const { email, password } = req.body || {};
    const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";

    if (!normalizedEmail || typeof password !== "string" || Buffer.byteLength(password, "utf8") > 72) {
        return res.status(400).json({ success: false, message: "Email and password are required" });
    }

    const user = await userModel.findOne({ email: normalizedEmail }).select("+password");
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    res.cookie("token", createToken(user._id.toString()), {
        ...cookieOptions(),
        maxAge: TOKEN_MAX_AGE
    });
    return res.status(200).json({ success: true, user: publicUser(user) });
};

const logout = (req, res) => {
    res.clearCookie("token", cookieOptions());
    return res.status(200).json({ success: true, message: "Signed out successfully" });
};

const getCurrentUser = (req, res) => {
    return res.status(200).json({ success: true, user: publicUser(req.authUser) });
};

export { getCurrentUser, login, logout, signup };