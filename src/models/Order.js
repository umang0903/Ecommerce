import mongoose, { Schema } from "mongoose";

const orderSchema = new Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
    },
    items:[
        {
            product:{
                type:mongoose.Schema.Types.ObjectId,
                ref:"Product",
            },
            quantity:{
               type:Number,
               required:true,
            },
            price:Number
        }
    ],
    totalPrice:{
        type:Number,
        required:true,

    },

    isPaid:{
        type:Boolean,
        default:false,
    },
    orderStatus: {
        type:String,
        enum:[
          "Pending",
          "Processing",
          "Shipped",
          "Delivered",
          "Cancelled"
        ],
        default: "Pending"
    }

},{timestamps:true});

export const Order = mongoose.model("Order",orderSchema);

