import ApiError from "../utils/apiError.js";
import asyncHandler from "./asyncHandler.js"
import jwt from "jsonwebtoken"
import {User} from "../models/User.js";

const authenticate=asyncHandler(async(req,res,next)=>{
    let token;
    try {

        // console.log("VERIFY SECRET:", process.env.ACCESS_TOKEN_SECRET);


        // token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ","").trim();

        const authHeader = req.header("Authorization");

        token =
            req.cookies?.accessToken ||
            (authHeader?.startsWith("Bearer ")
            ? authHeader.split(" ")[1]
            : null);
        if(!token){
            throw new ApiError(401,"access token is missing ");
        }
        const decodedToken= jwt.verify(token,process.env.ACCESS_TOKEN_SECRET);
        const user= await User.findById(decodedToken.id).select("-refreshTokenHash");
        if(!user){
            throw new ApiError(401,"Invaaaaaaalid access token ");
        }
        req.user=user;
        // console.log("TOKEN:", token);
        // console.log("USER FOUND:", user?._id);
        next();
        // console.log("NEXT CALLED ");
    } catch (error) {
        // throw new ApiError(401,error?.message || "Invaaaaaalid access token");
        // if (error.name === "TokenExpiredError") {
        //     throw new ApiError(401, "Access token expired");
        // }

        // throw new ApiError(401, "Invalid access token");
        console.log("ERROR NAME:", error.name);
        console.log("ERROR MESSAGE:", error.message);
        console.log("TOKEN:", token);

        throw new ApiError(401, "Invalid access token");
    }
    // console.log("AUTH MIDDLEWARE END");
})
export default authenticate;
