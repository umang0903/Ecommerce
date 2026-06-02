import express from "express"
import { createCategory,getAllCategories } from "../controllers/CategoryController.js"

import ApiError from "../utils/apiError.js"
import ApiResponse from "../utils/apiResponse.js"
import authorizeRole from "../middlewares/role.js"
import authenticate from "../middlewares/authMiddleware.js"

const router = express.Router();

router.post("/createCategory",authenticate,authorizeRole("admin"),createCategory);
router.get("/getCategories",getAllCategories);

export default router;