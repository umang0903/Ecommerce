import asyncHandler from "../middlewares/asyncHandler.js";
import authenticate from "../middlewares/authMiddleware.js";
import { Cart } from "../models/Cart.js";
//check is userId correct
import ApiError from "../utils/apiError.js";

// export const addToCart=asyncHandler(async(req,res)=>{
//     const {productId,quantity}=req.body;
//     if(!productId) throw new ApiError(400,"productid is required");
//     const userId=req.body.user_id;
//     const cart=await Cart.findById(userId);
//     if(!cart){
//         cart=await Cart.create({
//             user:userId,
//             items:[
//                 {
//                     product:productId,
//                     quantity:quantity ||1
//                 }
//             ]
//         });
//         res.status(200).json({
//             message:"cart created successfully",
//             cart
//         });
//     };
//     const productIndex=cart.items.findIndex(
//         (item)=>item.product.toString()===productId
//     );
//     if(productIndex>-1){
//         cart.items[productIndex].quantity+=quantity || 1;
//     }
//     else{
//         cart.items.push({
//             product:productId,
//             quantity:quantity ||1
//         });
//     }
//     await cart.save();
//     res.status(200).json({
//         message:"products added in cart",
//         cart
//     });
// })

export const addToCart=asyncHandler(async(req,res)=>{
    const userId = req.user.id;
    const {product, quantity=1}=req.body;
    await Cart.findOneAndUpdate(
        {user:userId},
        {
            $setOnInsert:{
                user:userId,
                items:[]
            }
        },
        {
            upsert:true,
            new:true
        }

    );
    const updatedCart=await Cart.findOneAndUpdate(
        {
            user:userId,
           "items.product":product
        },
        {
            $inc:{
                "items.$.quantity":quantity
            }
        },
        {new:true}
    );
    if(updatedCart){
        return res.status(200).json({
            message:"product quantity updated",
            cart:updatedCart
        })
    };
    const cart=await Cart.findOneAndUpdate(
        {user:userId},
        {
            $push:{
                items:{
                    product:product,
                    quantity
                }
            }
        },
        {new:true}
    );
    return res.status(200).json({
        message:"product added in cart",
        cart
    });
});

export const carts=asyncHandler(async(req,res)=>{
    const userId=req.user.id;
    
    const cart=await Cart.findOne({user:userId}).populate("items.product","name");
    
    if(!cart) throw new ApiError(400,"no cart exists for the user");
    res.status(200).json({
        message:"here are your all products in the cart",
        cart,
    })
});

export const removeFromCart=asyncHandler(async(req,res)=>{
    const userId=req.user.id;
    const {product}=req.body;
    const cart=await Cart.findOneAndUpdate(
        {
            user:userId,
            "items.product":product
        },
        {
            $inc:{
                "items.$.quantity":-1
            }
        },
        {new:true}
    );
    cart=await Cart.findOneAndUpdate(
        {user:userId},
        {
            $pull:{
                items:{
                    quantity:{$lte:0}
                }
            }
        },
        {new:true}
    );
    res.status(200).json({
        message:"value decreased seccessfully",
        cart
    })
});

export const carty=asyncHandler(async(req,res)=>{
    const userId=req.user.id;
    const {product}=req.body;
    const cart=await Cart.findOneAndUpdate(
        {user:userId},
        {
            $pull:{
                items:{
                    product:product
                }
            }
        },
        {new:true}
    );
    res.status(200).json({
        message:"product deleted successfully",
        cart
    })
});

