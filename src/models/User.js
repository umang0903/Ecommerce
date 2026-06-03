import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";

const userSchema=new Schema({
    username:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
        trim:true,
        lowercase:true,
        validate:{
            validator:email=> /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
            message: props => `${props.value} is not a valid email `
        }
    },
    password:{
        type:String,
        required:true,
    },
    role:{
        type:String,
        enum:["user","admin"],
        default:"user",
    },
    phone:String,
    refreshTokenHash:{
        type:String,
        default:null
    }
},{timestamps:true});

userSchema.index({
    email:1
})

// userSchema.pre("save",async function (next){
//     if(!this.isModified("password")) return next();
//     this.password=await bcrypt.hash(this.password,12);
//     next();
// });
userSchema.pre("save",async function (){
    if(!this.isModified("password")) return ;
    this.password=await bcrypt.hash(this.password,12);
   
});

userSchema.methods.isPasswordCorrect=async function (password){
    return await bcrypt.compare(password,this.password);
}
export const User=mongoose.model("User",userSchema);
