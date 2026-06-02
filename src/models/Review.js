import mongoose, { mongo, Schema } from "mongoose";

const reviewSchema = new Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
    },
    product:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Product",
    },
    rating:Number,
    comment:{
        type:String,
    },

},{timestamps:true});

const Review=mongoose.model("Review",reviewSchema);
export default Review;
