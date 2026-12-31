const express=require("express");
const router=express.Router();
const Review=require("../models/Review");
const Property=require("../models/Property");
const authMiddleware=require("../middleware/authMiddleware");
router.post("/:propertyId",authMiddleware,async(req,res)=>{
    try{
        const {rating,comment}=req.body;
        if(!Number.isInteger(Number(rating))||Number(rating)<1||Number(rating)>5){
            return res.status(400).json({
                message:"Rating must be between 1 and 5"
            });
        }
        if(!comment||comment.trim().length<3){
            return res.status(400).json({
                message:"Please enter a review of atleast 3 characters"
            });
        }
        const property=await Property.findById(req.params.propertyId);
        if(!property){
            return res.status(404).json({
                message:"Property not found"
            });
        }
        if(property.host.toString()===req.userId.toString()){
            return res.status(403).json({
                message:"Hosts can't review their own property"
            });
        }
        const existingReview=await Review.findOne({
            property:req.params.propertyId,
            user:req.userId
        });
        if(existingReview){
            return res.status(409).json({
                message:"You have already reviewd this proeprty"
            });
        }
        const review=new Review({
            property:req.params.propertyId,
            user:req.userId,
            rating:Number(rating),
            comment:comment.trim()
        });
        await review.save();
        res.status(201).json({
            message:"Review submitted successfully",
            review
        });
    }catch(error){
        if(error.code==11000){
            return res.status(409).json({
                message:"You have already reviewd this property"
            });
        }
        res.status(500).json({
            message:"Unable to submit review",
            error:error.message
        });
    }
});
router.get("/:propertyId",async (req,res)=>{
    try {
        const reviews=await Review.find({
            property:req.params.propertyId
        })
        .populate("user","name")
        .sort({ createdAt: -1 });
        const totalReviews=reviews.length;
        const averageRating = totalReviews?reviews.reduce((sum, review)=>sum+review.rating,0)/totalReviews:0;
        res.status(200).json({
            totalReviews,
            averageRating:Number(averageRating.toFixed(1)),
            reviews
        });
    }catch(error){
        res.status(500).json({
            message:"Unable to retrieve reviews",
            error:error.message
        });
    }
});
module.exports=router;