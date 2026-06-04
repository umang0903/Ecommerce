import { Review } from "../models/Review.js";
import asyncHandler from "../middlewares/asyncHandler.js";
import ApiError from "../utils/apiError.js";
import ApiResponse from "../utils/apiResponse.js";

export const reviews=asyncHandler(async(req,res)=>{
    const userId=req.user.id;
    const {product,rating,comment}=req.body;
    const review=await Review.create({
        user:userId,
        product:product,
        rating:rating || null,
        comment:comment || ""
    })
    res.status(200).json({
        message:"review created successfully",
        review
    })
});
export const review=asyncHandler(async(req,res)=>{
    const id=req.user.id;
    const page=Math.max(Number(req.query.page) || 1,1);
    const limit=Math.min(Math.max(Number(req.query.limit) || 10,1) , 100);
    const filter={};
    if(req.query.minRating || req.query.maxRating){
        filter.rating={};
        if(req.query.minRating){
            filter.rating.$gte=Number(req.query.minRating);
        }
        if(req.query.maxRating){
            filter.rating.$lte=Number(req.query.maxRating);
        }
    }
    // if(req.query.search){
    //     filter.product={
    //         $regex:req.query.search,
    //         $options:"i"
    //     }
    // }

    //has to add the logic where we can find reviews by typing product name also


    filter.user=id;
    const [reviews,totalCount]=await Promise.all([
        Review.find(filter)
                                .populate("user","username")
                                .populate("product","name")
                                .sort("-createdAt")
                                .skip((page-1)*limit)
                                .limit(limit),
        Review.countDocuments(filter)
    ]);
    const hasNextPage=page<Math.ceil(totalCount/limit);
    const hasPrevPage=page>1;
    res.status(200).json({
        message:"here are your all reviews",
        reviews,
        hasNextPage,
        hasPrevPage,
        totalCount,
    })
});
// export const allReviews=asyncHandler(async(req,res)=>{
//     const page=Math.max(Number(req.query.page) || 1,1);
//     const limit=Math.min(Math.max(Number(req.query.limit) || 10,1) , 100);
//     const filter={};
//     if(req.query.minRating || req.query.maxRating){
//         filter.rating={};
//         if(req.query.minRating){
//             filter.rating.$gte=Number(req.query.minRating);
//         }
//         if(req.query.maxRating){
//             filter.rating.$lte=Number(req.query.maxRating);
//         }
//     }
//     const reviews=await Review.find(filter)
//                                 .populate("user","username")
//                                 .populate({
//                                     path:"product",
//                                     select:"name",
//                                     populate:{
//                                         path:"category",
//                                         select:"name"
//                                     }
//                                 })
//                                 .sort("-rating")
//                                 .skip((page-1)*limit)
//                                 .limit(limit)
    
// })

export const revieww=asyncHandler(async(req,res)=>{
    const userId=req.user.id;
    const reviewId=req.params.id;

    const review=await Review.findOneAndDelete(
        {
            user:userId,
            _id:reviewId
        }
    );
    if(!review) throw new ApiError(400,"review not found or you are not authorized");
    res.status(200).json({
        message:"review deleted successfully",
        review
    })
});