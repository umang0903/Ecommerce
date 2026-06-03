import express from "express"
import { createProduct,allProducts,singleProduct } from "../controllers/productController.js"
import authenticate from "../middlewares/authMiddleware.js"
import authorizeRole from "../middlewares/role.js"

const router=express.Router();
router.post("/product",authenticate,authorizeRole("admin"),createProduct);
router.get("/product",allProducts);
router.get("/product/:id",authenticate,singleProduct);

export default router;
















