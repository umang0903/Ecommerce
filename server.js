import dotenv from "dotenv"
// import app from "./app.js"
import connectDB from "./src/db/db.js"
import  express from "express"
import authRoutes from "./src/routes/authRoutes.js"
import categoryRoutes from "./src/routes/categoryRoutes.js"
import productRoutes from "./src/routes/productRoutes.js";
import reviewRoutes from "./src/routes/reviewRoutes.js"
import cartRoutes from "./src/routes/cartRoutes.js"
import orderRoutes from "./src/routes/orderRoutes.js"
import paymentRoutes from "./src/routes/paymentRoutes.js"
import errorHandler from "./src/middlewares/errorHandler.js";
import cookieParser from "cookie-parser";

dotenv.config();
connectDB();

const app=express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth",authRoutes);
app.use("/api/category",categoryRoutes);
app.use("/api/product",productRoutes);
app.use("/api/review",reviewRoutes);
app.use("/api/cart",cartRoutes);
app.use("/api/order",orderRoutes);
app.use("/api/payment",paymentRoutes);
app.use(errorHandler);

app.get("/",(req,res)=>{
    res.send("E commerce is running...");
})
app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
});



