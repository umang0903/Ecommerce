import mongoose, { Schema } from "mongoose";

const paymentSchema =new Schema({
    order:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Order",
        required:true
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    amount:Number,
    status:{
        type:String,
        enum:["Success","Pending","Failed"],
        default:"Pending",
    }
},{timestamps:true});
export const Payment= mongoose.model("Payment",paymentSchema);
