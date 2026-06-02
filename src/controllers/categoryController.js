import asyncHandler from "../middlewares/asyncHandler.js";
import Category from "../models/Category.js"
import ApiError from "../utils/apiError.js";
import ApiResponse from "../utils/apiResponse.js";

export const createCategory = asyncHandler(async(req,res)=>{
    const {name}=req.body;
    const exists=await Category.findOne({name});
    if(exists){
        throw new ApiError(401,"This category already exists");
    }

    const catogory = new Category({name});
    await catogory.save();
    ApiResponse(res,{name},"category created",201);
});

export const getAllCategories = asyncHandler(async(req,res)=>{
    const categories = await Category.find();
    ApiResponse(res,{categories},"All the categories are here",201);
});
