import asyncHandler from "../middlewares/asyncHandler.js";
import Product from "../models/Product.js"
import ApiError from "../utils/apiError.js";
import ApiResponse from "../utils/apiResponse.js";

export const createProduct = asyncHandler(async(req,res)=>{
    const {name,category,price,stock,review,description,image}=req.body;
    const product = await Product.create({
        name,
        category:category || "General",
        price,
        stock:stock ?? 0,
        review:review || null,
        description:description || "",
        image:req.file?req.file.path : null,
    })
    ApiResponse(res,{product},"product is created successfully",201);
});

export const getAllProduct = asyncHandler(async(req,res)=>{
    const products = await Product.find().populate("category","name");
    //here above we have to do nested populate i.e. popoulate the review also but fro now , we are omitting that field
    ApiResponse(res,{products},"all the products are here",201);
});

export const getSingleProduct = asyncHandler(async(req,res)=>{
    const product = await Product.findById(req.params.id).populate("category","name");
    if(!product){
        throw new ApiError(404,"product not found");
    }
    ApiResponse(res,{product},"this is the required product",201);
});
 