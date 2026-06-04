import { Payment } from "../models/Payment.js";
import asyncHandler from "../middlewares/asyncHandler.js";
import ApiError from "../utils/apiError.js";
import { Order } from "../models/Order.js";
import { Product } from "../models/Product.js";

export const payment=asyncHandler(async(req,res)=>{
    const userId=req.user.id;
    const {orderId}=req.body;
    const order=await Order.findOne({
        _id:orderId,
        user:userId
    });
    if(!order) throw new ApiError(404,"order not found");
    if(order.status==="paid") throw new ApiError(400,"order already paid");
    for(const item of order.items){
        const product=await Product.findById(item.product);
        if(product.stock<item.quantity){
            throw new ApiError(400,`${product.name} is out of stock`)
        };
    };
    payment.status="paid";
    order.isPaid=true;
    await order.save();
    for(const item of order.items){
        await Product.findByIdAndUpdate(
            item.product,
            {
                $inc:{
                    stock:-item.quantity
                }
            }
        );
    };
    res.status(200).json({
        message:"payment done",
        order
    })
});
