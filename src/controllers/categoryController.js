import asyncHandler from "../middlewares/asyncHandler.js";
import ApiError from "../utils/apiError.js";
import ApiResponse from "../utils/apiResponse.js";
import { Category } from "../models/Category.js";

export const createCategory=asyncHandler(async(req,res)=>{
    const {name,description}=req.body;
    if(!name) throw new ApiError(400,"name is needed ");
    const exists=await Category.findOne({name});
    if(exists){ throw new ApiError(400,"category already exists")};
    const category=await Category.create({
        name,
        description
    });
    res.status(200).json({category,message:"category created successfully"});
});

export const allCategories=asyncHandler(async(req,res)=>{
    const page=Math.max(Number(req.query.page) || 1,1);
    const limit=Math.min(Math.max(Number(req.query.limit) || 1,1) , 100);
    sortBy="name";
    filter={};
    if(req.query.search){
        filter.name={
            $reges:req.query.search,
            $options:"i"
        };
    };
    const category=await Category.find(filter)
                                .sort(sortBy)
                                .skip((page-1)*limit)
                                .limit(limit);
    
    res.status(200).json({category},"all categories are");
});