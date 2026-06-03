import asyncHandler from "../middlewares/asyncHandler.js";
import { Category } from "../models/Category.js";
import {Product} from "../models/Product.js"
import { Review } from "../models/Review.js";
import ApiError from "../utils/apiError.js";
import ApiResponse from "../utils/apiResponse.js";

export const createProduct=asyncHandler(async(req,res)=>{
    const {name,category,image,description,price,stock}=req.body;
    if(!name || !price) throw new ApiError(400,"name and price  are required");
    if(category){
        const existCategory=await Category.findById(category);
        if(!existCategory) throw new ApiError(400,"category doesnot exist");
    }
    // if(review){
    //     const existReview=await Review.findById(review);
    //     if(!existReview) throw new ApiError(400,"category doesnot exist");
    // }
    
    const product=await Product.create({
        name,
        category:category || null,
        image:image || null,
        //image addeing is left and its whole logic is to be added 
        description:description || "",
        price,
        stock:stock || 0
    });
    ApiResponse(res,{product},"product created successfully",201);
});

export const singleProduct=asyncHandler(async(req,res)=>{
    const id=req.params.id;
    const product=await Product.findById(id).populate([
        {
            path:"category",
            select:"name description"
        }
    ]);
    if(!product) throw new ApiError(400,"product not found");
    const review=await Review.find({product:id}).populate("user","username");
    ApiResponse(res,{product ,review},"product found",201);
});

export const allProducts=asyncHandler(async(req,res)=>{
    const page=Math.max(Number(req.query.page) || 1,1);
    const limit=Math.min(Math.max(Number(req.query.limit) || 3,1) , 100);
    const sortArray=["name","price","stock","-stock","-price","-name","-createdAt","createdAt"];
    const sortBy=req.query.sort || "-createdAt";
    if(!sortArray.includes(sortBy)){
        throw new ApiError(400,"wrong sort field");
    }

    // //for aggregate only
    // let sortObject={};
    // if(sortBy.startsWith("-")){
    //     sortObject[sortBy.slice(1)]=-1;
    // }
    // else{
    //     sortObject[sortBy]=1;
    // }
    // //till here only
    const filter={};
    if(req.query.search){
        filter.name={
            $regex:req.query.search,
            $options:"i"
        };
    }
    else if(req.query.name){
        filter.name=req.query.name;
    }
    if(req.query.minPrice || req.query.maxPrice){
        filter.price={};
        if(req.query.minPrice){
            filter.price.$gte=Number(req.query.minPrice);
        }
        if(req.query.maxPrice){
            filter.price.$lte=Number(req.query.maxPrice);
        }
    }
    if(req.query.minStock || req.query.maxStock){
        filter.stock={};
        if(req.query.minStock){
            filter.stock.$gte=Number(req.query.minStock);
        }
        if(req.query.maxStock){
            filter.stock.$lte=Number(req.query.maxStock);
        }
    }
    const [products,totalProducts]=await Promise.all([
        Product.find(filter)
                .populate("category","name description")
                // .populate({
                //     "path":"category",
                //     "select":"name description"

                // })
                .sort(sortBy)
                .skip((page-1)*limit)
                .limit(limit),
        Product.countDocuments(filter)
    ]);
    // const products=await Product.find(filter)
    //                             .populate("category")
    //                             .sort(sortBy)
    //                             .skip((page-1)*limit)
    //                             .limit(limit);
    // const totalProducts=await Product.countDocuments(filter);
    const totalPages=Math.ceil(totalProducts/limit);
    const hasNextPage=page<totalPages;
    const hasPrevPage=page>1;
    res.status(200).json({message:"all products are",
                        products,
                        totalPages,
                        hasNextPage,
                        hasPrevPage,
                    });



    // const products=await Product.aggregate([
    //     {
    //         $match:filter
    //     },
    //     {$lookup:{
    //         from:"categories",
    //         localField:"category",
    //         foreignField:"_id",
    //         as:"category"
    //     }},
    //     // {
    //     //     $group:{
    //     //         _id:"$category",
    //     //         totalStock:{$sum:"$stock"},
    //     //         totalItmes:{$sum:1},
    //     //         totalPrice:{$sum:{$multiply:["$price","$stock"]}}
    //     //     }
    //     // },
    //     //it is for category not here 
    //     {$sort:sortObject},
    //     {$skip:skip},
    //     {$limit:limit},
        
    // ])
})
