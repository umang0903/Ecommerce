import { Order } from "../models/Order.js";
import asyncHandler from "../middlewares/asyncHandler.js";
import ApiError from "../utils/apiError.js";
import { Product } from "../models/Product.js";
import { Cart } from "../models/Cart.js";

export const order=asyncHandler(async(req,res)=>{
    const userId=req.user.id;
    const{product,quantity}=req.body;
    const pro=await Product.findById(product);
    if(!pro) throw new ApiError(404,"product not found");
    if(pro.stock<quantity) throw new ApiError(400,"not enough stock");
    const totalPrice=(pro.price)*(quantity);
    const order=await Order.create({
        user:userId,
        items:[
            {
                product:pro._id,
                price:pro.price,
                quantity
            }
        ],
        totalPrice
    });
    res.status(200).json({
        message:"order done now do payment",
        success:true,
        order
    });
});

export const orderFromCart=asyncHandler(async(req,res)=>{
    const userId=req.user.id;
    const cart=await Cart.findOne({user:userId}).populate("items.product");
    console.log(cart);
    if(!cart) throw new ApiError(404,"cart not found");
    if(cart.items.length===0) throw new ApiError(400,"cart has no items");
    for(const item of cart.items){
        if(item.product.stock<item.quantity){
            throw new ApiError(400,`${item.product.name} is out of stock`)
        }
    }
    let totalPrice=0;
    const orderItems=cart.items.map((item)=>{
        totalPrice+=item.product.price * item.quantity;
        return{
            product:item.product._id,
            quantity:item.quantity,
            price:item.product.price
        }
    });
    const order=await Order.create({
        user:userId,
        items:orderItems,
        totalPrice
    });
    cart.items=[];
    await cart.save();
    res.status(200).json({
        message:"order done , now do payment",
        success:true,
        order
    });
});
export const cancelOrder=asyncHandler(async(req,res)=>{
    const order=await Order.findOne({
        _id:req.params.id,
        user:req.user.id
        
    });
    if(!order) throw new ApiError(400,"order does not exist");
    if(order.status==="paid") throw new ApiError(400,"paid orders can not be cancelled");
    order.status="Cancelled";
    await order.save();
    res.status(200).json({
        message:"order canccelled",
        order
    })
});
export const orders=asyncHandler(async(req,res)=>{
    const orders=await Order.find({
        user:req.user.id
    }).populate("items.product");
    res.status(200).json({
        message:"here are your all orders",
        orders
    })
});
export const getOrder=asyncHandler(async(req,res)=>{
    const id=req.params.id;
    const order=await Order.findOne({
        _id:id,
        user:req.user.id
    }).populate("items.product");
    if(!order) throw new ApiError(400,"no such order exists");
    res.status(200).json({
        message:"here is your order",
        order
    })
});