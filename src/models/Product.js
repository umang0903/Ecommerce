import mongoose, { Schema } from "mongoose";
import Category from "./Category.js";
import Review from "./Review.js";

const productSchema=new Schema({
    name:{
        type:String,
        required:true,

    },
    category:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Category",
    },
    image:{
        type:String,
    },
    price:{
        type:Number,
        required:true,
    },
    stock:{
        type:Number,
        default:0,
    },
    review:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Review",
    },
    
    description:{
        type:String,
        required:true,
    }
},{timestamps:true});

const Product=mongoose.model("Product",productSchema);
export default Product;
