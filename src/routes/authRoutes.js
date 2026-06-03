import express from "express"
import { login,signUp,logout,getUserProfile } from "../controllers/authController.js"
import authenticate from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/signup",signUp);
router.post("/login",login);
router.post("/logout",authenticate,logout);
router.get("/profile",authenticate,getUserProfile);

export default router;
