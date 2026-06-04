import { order,orderFromCart,orders,getOrder,cancelOrder } from "../controllers/orderController.js";
import express from "express"
import authenticate from "../middlewares/authMiddleware.js";

const router=express.Router();

router.post("/order",authenticate,order);
router.post("/orderCart",authenticate,orderFromCart);
router.get("/order",authenticate,orders);
router.get("/order/:id",authenticate,getOrder);
router.patch("/order/:id",authenticate,cancelOrder);
export default router;