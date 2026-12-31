import { Router } from "express";
import {
    getCurrentUser,
    login,
    logout,
    signup
} from "../controllers/user.contoller.js";
import { requireAuth } from "../middleware/Authentication.js";

const authRouter = Router();

authRouter.post("/signup", signup);
authRouter.post("/login", login);
authRouter.post("/logout", logout);
authRouter.get("/me", requireAuth, getCurrentUser);

export default authRouter;
