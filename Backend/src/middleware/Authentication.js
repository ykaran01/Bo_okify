import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import userModel from "../modules/user.modules.js";

const authenticate = async (req, res, next, requiredRole) => {
    const authorization = req.headers.authorization;
    const token = req.cookies?.token ||
        (authorization?.startsWith("Bearer ") ? authorization.slice(7) : null);

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized"
        });
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        if (
            typeof payload === "string" ||
            typeof payload.sub !== "string" ||
            !mongoose.isValidObjectId(payload.sub)
        ) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        const user = await userModel.findById(payload.sub);
        if (!user) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        req.user = user._id.toString();
        req.authUser = user;
        if (requiredRole && user.role !== requiredRole) {
            return res.status(403).json({ success: false, message: "Admin required" });
        }
        next();
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError || error instanceof jwt.TokenExpiredError) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        next(error);
    }
};

const requireAuth = (req, res, next) => authenticate(req, res, next);
const requireAdmin = (req, res, next) => authenticate(req, res, next, "admin");

export { requireAuth, requireAdmin };