import jwt from "jsonwebtoken"
import ApiError from "./apiError.js"
import crypto from "crypto"

export const signAccessToken=(payload)=>{
    return jwt.sign(payload,process.env.ACCESS_TOKEN_SECRET,{expiresIn:process.env.ACCESS_TOKEN_EXPIRY || "15m"});
}

export const signRefreshToken =(payload)=>{
    return jwt.sign(payload,process.env.REFRESH_TOKEN_SECRET,{expiresIn:process.env.REFRESH_TOKEN_EXPIRY || "7d"});
}


export const hashToken=(token)=>{
    return crypto.createHash("sha256").update(token).digest("hex");
};

export const issueTokensForUser=(user)=>{
    const payload = {id:user._id.toString(),role:user.role};
    const accessToken=signAccessToken(payload);
    const refreshToken=signRefreshToken(payload);
    return {accessToken,refreshToken};
}

export const verifyRefreshToken=(token)=>{
    try {
        const payload=jwt.verify(token,process.env.REFRESH_TOKEN_SECRET);
        return payload;
    } catch (error) {
        throw new ApiError(401,"Invalid or expired refresh token ");
    }
}