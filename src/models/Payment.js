import mongoose, { mongo } from "mongoose";

const paymentSchema =new Schema({
    order:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Order",
    },
    amount:Number,
    status:{
        type:String,
        default:"Success",
    }
},{timestamps:true});
export default mongoose.model("Payment",paymentSchema);
