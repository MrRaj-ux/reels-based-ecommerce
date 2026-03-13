const foodpatner=require('../models/foodPatner');
const userModel=require('../models/userModel');
const jwt =require('jsonwebtoken');

const foodPatnerMiddleware =async (req,res,next)=>{
      const token=req.cookies.token;
      if(!token){
            return res.status(401).json({
                  message : "You need to login first"
            });
      }

      try{
            const decoded=jwt.verify(token,process.env.JWT_SECRET);
            const foodPatner=await foodpatner.findById(decoded.id);

            req.foodPatner=foodPatner;
            next();
      }
      catch(err){
            return res.status(402).json({
                  message : "unauthorised access",
                  err : "err"
            });
      }
}

const authUserMiddleware=async (req,res,next)=>{
      const token=req.cookies.token;

      if(!token){
            res.status(401).json({
                  message : "user need to login "
            });
      }
      try{
            const decoded=jwt.verify(token,process.env.JWT_SECRET);
            const user=userModel.findById(decoded.id);
            req.user=user;
            next();
      }
      catch(err){
            res.status(401).json({
                  error : err
            })
      }
}

module.exports={
      foodPatnerMiddleware,
      authUserMiddleware
};
