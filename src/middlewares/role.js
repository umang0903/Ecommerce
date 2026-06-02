import ApiError from "../utils/apiError.js";

// const authorizeRole = (...allowedRoles)=>{
//     return(req,res,next)=>{
//         if(user.role?.role !==role){
//             return next(new ApiError(403,"You are not authorize to "))
//         }
//         next();
//     }
// }
// above is the easy version of it 

const authorizeRole =(...allowedRoles)=>{
    return (req,res,next)=>{
        if(!req.user || !req.user.role){
            return next(new ApiError(401,"unauthorize : no user found "));
            
        }
        if(!allowedRoles.includes(req.user.role)){
            return next(new ApiError(401,"you do not have permission to open this"));
        }
        next();
    }
};
export default authorizeRole;