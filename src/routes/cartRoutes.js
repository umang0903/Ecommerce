import { addToCart,carty,carts,removeFromCart } from "../controllers/cartController.js";
import express from "express"
import authenticate from "../middlewares/authMiddleware.js";
import authorizeRole from "../middlewares/role.js";

const router=express.Router();

router.post("/cart",authenticate,addToCart);
router.get("/cart",authenticate,carts);
router.patch("/cart",authenticate,removeFromCart);
router.delete("/cart",authenticate,carty);

export default router;