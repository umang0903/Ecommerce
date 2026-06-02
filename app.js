import express from "express";
import cors from "cors";
import authRoutes from "./src/routes/authRoutes.js"
import categoryRoutes from "./src/routes/categoryRoutes.js";
import productRoutes from "./src/routes/productRoutes.js";
import errorHandler from "./src/middlewares/errorHandler.js";
import cookieParser from "cookie-parser";

const app=express();

app.use(express.json());
// app.use(express.urlencoded({extended:true}));
// app.use(cors());
app.use(cookieParser());

app.use("/api/auth",authRoutes);
app.use("/api/users",authRoutes);
app.use("/api/products",productRoutes);
app.use("/api/category",categoryRoutes);


app.use(errorHandler);

app.get("/",(req,res)=>{
    res.send("E commerce is runnig...");
})

export default app;
