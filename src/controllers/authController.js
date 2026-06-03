import {User} from "../models/User.js";
import asyncHandler from "../middlewares/asyncHandler.js"
import ApiError from "../utils/apiError.js";
import ApiResponse from "../utils/apiResponse.js"
import { issueTokensForUser,verifyRefreshToken,hashToken } from "../utils/tokens.js";

export const signUp=asyncHandler(async(req,res)=>{
    // console.log("BODY:", req.body);

    const {username,email,password,role}=req.body;
    if(!username || !email || !password){
        throw new ApiError(404,"All fields are required for login ");
    }
    const exists=await User.findOne({$or:[{email},{username}]});
    if(exists){
        throw new ApiError(401,"user already exists ");
    }
    const user=new User({username,email,password,role:role || "user"});
    await user.save();

    // const user = await User.create({username,email,password})

    ApiResponse(res,{id:user._id,username:user.username,email:user.email},"user created",201);
});

export const login = asyncHandler(async(req,res)=>{
    const {email,password}=req.body;
    if(!email || !password){
        throw new ApiError(404,"All the fields are required for login");
    }
    const user = await User.findOne({email});
    if(!user) { throw new ApiError(401, "user not found in the database")};
    const isValid=await user.isPasswordCorrect(password);
    if(!isValid){
        throw new ApiError(401,"Invalid password or email ");
    }
    const {accessToken,refreshToken}=issueTokensForUser(user);
    user.refreshTokenHash=hashToken(refreshToken);
    await user.save();
///////////////////////
    console.log("SIGN SECRET:", process.env.ACCESS_TOKEN_SECRET);


    const cookieOptions={
        https:true,
        secure:true,
        expires:new Date(Date.now() + 7*60*60*24*1000)
    };
    res.cookie("refreshToken",refreshToken,cookieOptions);
    ApiResponse(res,{accessToken},"user is logged in",200);
});

export const logout = asyncHandler(async(req,res)=>{
    const token = req.cookies?.refreshToken || req.body?.refreshToken;
    if(token){
        try {
            const payload = verifyRefreshToken(token);
            const user = await User.findById(payload.id);
            if(user){
                user.refreshTokenHash=null;
                await user.save();
            }
        } catch (error) {
            console.error("Logout error:",error.message);
        }
    }
    res.clearCookie("refreshToken");
    ApiResponse(res,null,"logged out",200);
});


export const getUserProfile = asyncHandler(async(req,res)=>{
    const user = await User.findById(req.user._id);
    ApiResponse(res,user,"This is the info about the user ",200);
})