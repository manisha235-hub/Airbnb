const mongoose=require("mongoose");
const propertySchema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    location:{
        type:String,
        required:true
    },
    pricePerNight:{
        type:Number,
        required:true
    },
    maxGuests:{
        type:Number,
        required:true
    },
    propertyType:{
        type:[String],
        default:[]
    },
    host:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    }
    },{timestamps:true});
const Property=mongoose.model("Property",propertySchema);
module.exports=Property;
