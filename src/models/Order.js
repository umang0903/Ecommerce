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
            price:Number,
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
    status:{
        type:String,
        default:"pending",
    }

},{timestamps:true});

const Order = mongoose.model("Order",orderSchema);
export default Order;
