const express=require("express");
const bcrypt=require("bcryptjs");
const User=require("../models/user");
const jwt=require("jsonwebtoken");
const router=express.Router();
const authMiddleware=require("../middleware/authMiddleware");
router.post("/register",async(req,res)=>{
    try{
        const{name,email,password}=req.body;
        const existingUser=await User.findOne({email});
        if(existingUser){
            return res.status(400).json({
                message:"User already exists"
            });
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const newUser=new User({
            name,
            email,
            password:hashedPassword
        });
        await newUser.save();
        res.status(201).json({
            message:"User registered successfully"
        });
    }catch(error){
        res.status(500).json({
            message:"Registration failed",
            error:error.message
        });
    }
});
router.post("/login",async(req,res)=>{
    try{
        const{email,password}=req.body;
        const user=await User.findOne({email});
        if(!user){
            return res.status(400).json({
                message:"Invalid email or password"
            });
        }
        const isPasswordCorrect=await bcrypt.compare(
            password,
            user.password
        );
        if(!isPasswordCorrect){
            return res.status(400).json({
                message:"Invaild email or password"
            });
        }
        const token=jwt.sign(
            {userId:user._id},
            process.env.JWT_SECRET,
            {expiresIn:"7d"}
        );
        res.status(200).json({
            message:"Login successful",
            token:token,
            user:{
                id:user._id,
                name:user.name,
                email:user.email
            }
        });
    }catch(error){
        res.status(500).json({
            message:"Login failed",
            error:error.message
        });
    }
});

router.get("/profile",authMiddleware,async(req,res)=>{
    try {
        const user=await User.findById(req.userId).select("-password");
        if (!user) {
            return res.status(404).json({
                message:"User not found"
            });
        }
        res.status(200).json({
            message:"Profile retrieved successfully",
            user:user
        });
    } catch (error) {
        res.status(500).json({
            message:"Failed to retrieve profile",
            error:error.message
        });
    }
});


module.exports=router;