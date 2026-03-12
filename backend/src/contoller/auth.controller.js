const userModel=require('../models/userModel');
const bcrypt =require('bcrypt');
const jwt=require('jsonwebtoken');


async function userRegister(req,res){
      const {username,email,password}=req.body;

      const isUserRegistered=await userModel.findOne({email});

      if(isUserRegistered){
            return res.status(409).json({
                  success : false,
                  message : "User is already registered"
            });
      }

      const hasedpassword=await bcrypt.hash(password,10);

      let user=await userModel.create({
            username, email ,password : hasedpassword
      });

      const token=jwt.sign({id : user._id},process.env.JWT_SECRET);
      res.cookie("token",token);
      
      res.status(201).json({
            success : true,
            message  : "user Registered successfully",
            user: {
                  id: user._id,
                  username : user.username,
                  email  :user.email
            }
      });
}

const userLogin= async (req,res)=>{
      const {email ,password}=req.body;
      const checkuser=await userModel.findOne({email});

      if(!checkuser){
            res.status(400).json({
                  message : "email doesn't exist"
            });
      }
      const user=await bcrypt.compare(password,checkuser.password);
      if(!user){
            res.json({
                  message : "email or password is wrong"
            });
      }

      const token=jwt.sign({id : checkuser._id},process.env.JWT_SECRET);
      res.cookie("token",token);
      res.status(200).json({
            message : "you have logged in",
            user : {
                  username : checkuser.username,
                  email : checkuser.email
            }
      })
};

const userLogout=(req,res)=>{
      res.cookie('token',"");
      res.status(200).json({
            message : "you have been logout"
      })

}

module.exports= {
      userRegister,
      userLogin,
      userLogout
};