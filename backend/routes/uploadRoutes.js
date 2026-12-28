const express=require("express");
const multer=require("multer");
const cloudinary=require("../config/cloudinary");
const authMiddleware=require("../middleware/authMiddleware");
const router=express.Router();
const storage=multer.memoryStorage();
const upload=multer({
    storage:storage,
    limits:{fileSize:5*1024*1024},
    fileFilter:(req,file,cb)=>{
        if(file.mimetype.startsWith("image/")){
            cb(null,true);
        }else{
            cb(new Error("only image files are allowed"));
        }
    }
});
router.post("/",authMiddleware,upload.array("images",5),async(req,res)=>{
    try{
        if(!req.files||req.files.lenght===0){
            return res.status(400).json({
                message:"Please select atleast one image."
            });
        }
        const uploadPromises=req.files.map((file)=>{
            return new Promise((resolve,reject)=>{
                const stream=cloudinary.uploader.upload_stream(
                    {
                        folder:"Airbnb/properties"
                    },
                    (error,result)=>{
                        if(error){
                            reject(error);
                        }else{
                            resolve(result.secure_url);
                        }
                    }
                );
                stream.end(file.buffer);
            });
        });
        const imageUrls=await Promise.all(uploadPromises);
        res.status(200).json({
            message:"Images uploaded successfully",
            images:imageUrls
        });  
        }catch(error){
        console.error("CLOUDINARY UPLOAD ERROR:", error);
        res.status(500).json({
            message:"Image upload failed",
            error:error.message
        });
    }
});
module.exports=router;