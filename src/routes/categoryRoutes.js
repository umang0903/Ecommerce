import { createCategory,allCategories } from "../controllers/CategoryController.js"
import asyncHandler from "../middlewares/asyncHandler.js"
import ApiError from "../utils/apiError.js"
import ApiResponse from "../utils/apiResponse.js"
import authorizeRole from "../middlewares/role.js"
import authenticate from "../middlewares/authMiddleware.js"
import express from "express"

const router=express.Router();
router.post("/category",authenticate,authorizeRole("admin"),createCategory);
router.get("/category",allCategories);
export default router;