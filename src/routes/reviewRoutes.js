import { review,reviews,revieww } from "../controllers/reviewController.js";
import authenticate from "../middlewares/authMiddleware.js"
import authorizeRole from "../middlewares/role.js"
import express from "express"

const router=express.Router();

router.post("/review",authenticate,reviews);
router.get("/review",authenticate,review);
router.delete("/review",authenticate,revieww);
export default router;