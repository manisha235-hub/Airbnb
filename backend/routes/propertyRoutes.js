const express=require("express");
const Property=require("../models/Property");
const authMiddleware=require("../middleware/authMiddleware");
const { model } = require("mongoose");
const router=express.Router();
router.post("/",authMiddleware,async(req,res)=>{
    try{
        const{
            title,
            description,
            location,
            pricePerNight,
            maxGuests,
            propertyType,
            images,
        }=req.body;
        const newProperty=new Property({
            title,
            description,
            location,
            pricePerNight,
            maxGuests,
            propertyType,
            images,
            host:req.userId
        });
        await newProprty.save();
        res.status(201).json({
            message:"Property added successfully",
            property:newProperty
        });
    }catch(error){
        res.status(500).json({
            message:"Failed to add property",
            error:error.message
        });
    }
});
router.get("/",async(req,res)=>{
    try{
        const properties=await Property.find();
        res.status(200).json({
            message:"Properties retrieved suuccessfully",
            count:properties.length,
            properties:properties
        });
    }catch(error){
        res.status(500).json({
            message:"Failed to retrive properties",
            error:error.message
        });
    }
});
router.get("/search/location",async(req,res)=>{
    try{
        const location=req.query.location;
        if(!location){
            return res.status(400).json({
                message:"Please provide a location"
            });
        }
        const properties=await Property.find({
            location:{
                $regex:location,
                $options:"i"
            }
        });
        res.status(200).json({
            message:"Property found successfully",
            count:properties.length,
            properties:properties
        });
    }catch(error){
        res.status(500).json({
            message:"Failed to search properties",
            error:error.message
        });
    }
})
router.get("/search/price",async(req,res)=>{
    try{
        const minPrice=Number(req.query.minPrice);
        const maxPrice=Number(req.query.maxPrice);
        if(req.query.minPrice===undefined||req.query.maxPrice===undefined||!Number.isFinite(minPrice)||!Number.isFinite(maxPrice)||minPrice<0||maxPrice<minPrice){
            return res.status(400).json({
                message:"Please provide a valid minimum and maximum price"
            });
        }
        const properties=await Property.find({
            pricePerNight:{
                $gte:minPrice,
                $lte:maxPrice
             }
        });
        res.status(200).json({
            message:"Properties found successfully",
            count:properties.length,
            properties:properties
        });
    }catch(error){
        res.status(500).json({
            message:"Failed to search properties",
            error:error.message
        });
    }
});
router.get("/search/guests",async(req,res)=>{
    try{
        const guests=Number(req.query.guests);
        if(req.query.guests===undefined||!Number.isInteger(guests)||guests<=0){
            return res.status(400).json({
                message:"Please provide a valid number of guests"
            });
        }
        const properties=await Property.find({
            maxGuests:{
                $gte:guests
            }
        })
        res.status(200).json({
            message:"Properties found successfully",
            count:properties.length,
            properties:properties
        });
    }catch(error){
        res.status(500).json({
            message:"Failed to search properties",
            error:error.message
        });
    }
});
router.get("/search/type",async(req,res)=>{
    try{
        const propertyType=req.query.propertyType;
        if(!propertyType||!propertyType.trim()){
            return res.status(400).json({
                message:"Please provide a property type"
            });
        }
        const properties=await Property.find({
            propertyType:{
                $regex:propertyType.trim(),
                $options:"i"
            }
        });
        res.status(200).json({
            message:"Properties found successfully",
            count:properties.length,
            properties:properties
        });
    }catch(error){
        res.status(500).json({
            message:"Failed to search properties",
            error:error.message
        });
    }
});
router.get("/search",async(req,res)=>{
    try {
        const {location, minPrice, maxPrice, guests, propertyType}=req.query;

        const filter={};
        if (location!==undefined){
            if (!location.trim()){
                return res.status(400).json({
                    message:"Invalid location"
                });
            }
            filter.location={
                $regex:location.trim(),
                $options:"i"
            };
        }
        if (minPrice!==undefined||maxPrice!==undefined){
            const min=minPrice!==undefined?Number(minPrice):0;
            const max=maxPrice!==undefined?Number(maxPrice):Infinity;
            if(!Number.isFinite(min)||min<0||(maxPrice!==undefined&&(!Number.isFinite(max)||max<min))){
                return res.status(400).json({
                    message:"Invalid price range"
                });
            }
            filter.pricePerNight={
                $gte:min,
                ...(maxPrice!==undefined&&{$lte:max})
            };
        }
        if(guests!==undefined){
            const guestCount=Number(guests);
            if (!Number.isInteger(guestCount)||guestCount<=0){
                return res.status(400).json({
                    message:"Invalid guest count"
                });
            }
            filter.maxGuests={
                $gte:guestCount
            };
        }
        if(propertyType!==undefined){
            if(!propertyType.trim()){
                return res.status(400).json({
                    message:"Invalid property type"
                });
            }
            filter.propertyType={
                $regex:propertyType.trim(),
                $options:"i"
            };
        }
        const properties=await Property.find(filter);
        res.status(200).json({
            message:"Properties found successfully",
            count:properties.length,
            properties
        });
    }catch(error){
        res.status(500).json({
            message:"Failed to search properties",
            error:error.message
        });
    }
});
router.get("/my-properties",authMiddleware,async(req,res)=>{
    try{
        const properties=await Property.find({
            host:req.userId
        });
        res.status(200).json({
            message:"Your properties retrived successfully",
            count:properties.length,
            properties
        });
    }catch(error){
        res.status(500).json({
            message:"Unable to retrive your properties",
            error:error.message
        });
    }
});
router.get("/:id",async(req,res)=>{
    try{
        const property=await Property.findById(req.params.id).populate("host","name");
        if(!property){
            return res.status(404).json({
                message:"Property not found"
            });
        }
        res.status(200).json({
            message:"Property retrieved successfully",
            property:property
        });
    }catch(error){
        console.error("Fetch property error:",error);
        res.status(500).json({
            message:"Failed to retrieve property",
            error:error.message
        });
    }
});
router.put("/:id",authMiddleware,async(req,res)=>{
    try{
        const property=await Property.findById(req.params.id);
        if(!property){
            return res.status(404).json({
                meassage:"Property Not found"
            });
        }
        if(property.host.toString()!==req.userId){
            return res.status(403).json({
                message:"You are not authorzed to update this property"
            });
        }
        const allowedFields=["title","description","location","pricePerNight","maxGuests","propertyType","images"];
        const updates={};
        allowedFields.forEach((field)=>{
            if(req.body[field]!==undefined){
                updates[field]=req.body[field];
            }
        });
        if(Object.keys(updates).length===0){
            return res.status(400).json({
                message:"No valid field provided for update"
            });
        }
        const updateProperty=await Property.findByIdAndUpdate(
            req.params.id,
            updates,
            {new:true,runValidators:true}
        );
        res.status(200).json({
            message:"Property update successfully",
            property:updateProperty
        });
    }catch(error){
        res.status(500).json({
            meassage:"Failed to update property",
            error:error.message
        });
    }
});
router.delete("/:id",authMiddleware,async(req,res)=>{
    try{
        const property=await Property.findById(req.params.id);
        if(!property){
            return res.status(404).json({
                message:"Property not found"
            });
        }
        if(property.host.toString()!=req.userId){
            return res.status(403).json({
                message:"You are not authorized to delte this property"
            });
        }
        await Property.findByIdAndDelete(req.params.id);
        res.status(200).json({
            message:"Property deleted successfully"
        });
    }catch(error){
        res.status(500).json({
            message:"Failed to delete property",
            error:error.message
        });
    }
});
module.exports=router;