const jwt=require("jsonwebtoken");
const authMiddleware=(req,res,next)=>{
    try{
        const token=req.headers.authorization;
        if(!token){
            return res.status(401).json({
                message:"Access denied.No token provided"
            });
        }
        const decoded=jwt.verify(
        token.split(" ")[1],
        process.env.JWT_SECRET
        );
        req.userId=decoded.userId;
        next();
    }
    catch(error){
        return res.status(401).json({
            message:"Invalid or expired token"
        });
    }
};
module.exports=authMiddleware;