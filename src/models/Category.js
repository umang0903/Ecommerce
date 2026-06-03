import mongoose, { Schema } from "mongoose";

const categorySchema = new Schema({
    name:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    description:String
},{timestamps:true});

export const Category=mongoose.model("Category",categorySchema);

