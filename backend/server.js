const express=require("express");
const cors=require("cors");
require("dotenv").config();
const connectDB=require("./config/db");
const userRoutes=require("./routes/userRoutes");
const propertyRoutes=require("./routes/propertyRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const app=express();
const reviewRoutes=require("./routes/reviewRoutes");
app.use(cors());
app.use(express.json());
app.use("/api/users",userRoutes);
app.use("/api/properties",propertyRoutes);
app.use("/api/upload",uploadRoutes);
app.use("/api/reviews",reviewRoutes);
app.get("/",(req,res)=>{res.send("Airbnb backend is running ")});
const PORT=process.env.PORT||5000;
connectDB().then(()=>{
    app.listen(PORT,()=>{console.log(`Server running on port ${PORT}`);})
});