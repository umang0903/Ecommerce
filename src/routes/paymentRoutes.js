import { payment } from "../controllers/paymentController.js";
import express from "express";
import authenticate from "../middlewares/authMiddleware.js";

const router=express.Router();

router.patch("/payment",authenticate,payment);
export default router;