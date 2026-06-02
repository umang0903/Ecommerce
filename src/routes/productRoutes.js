import express from "express"
import { createProduct,getAllProduct,getSingleProduct } from "../controllers/productController.js"
import authenticate from "../middlewares/authMiddleware.js"
import authorizeRole from "../middlewares/role.js"

const router = express.Router();

router.post("/createProduct",authenticate,authorizeRole("admin"),createProduct)
// in above upload image middleware will also be added 

router.get("/getAllProducts",getAllProduct);
router.get("/getSingleProducts/:id",getSingleProduct);

export default router;
