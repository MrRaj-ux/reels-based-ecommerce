const userModel=require('../models/userModel');
const foodPatnerModel=require('../models/foodPatner');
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
      res.clearCookie('token');
      res.status(200).json({
            message : "you have been logout"
      })

}

const foodPartnerRegister= async (req,res)=>{
      const {username,password,email}=req.body;

      const isFoodPartnerRegisted=await foodPatnerModel.findOne({
            email
      });
      if(isFoodPartnerRegisted){
            return res.status(201).json({
                  message : "food partner is already registered"
            });
      }

      const hashedPassword=await bcrypt.hash(password,10);
      const foodPartnerCreation=await foodPatnerModel.create({
            username , email , password : hashedPassword
      });

      const token=jwt.sign({id : foodPartnerCreation._id},process.env.JWT_SECRET);
      res.cookie("token",token);
      res.json({
            message  : "food partner is registered",
            foodpatner : {
                  username : foodPartnerCreation.username,
                  emial : foodPartnerCreation.email,
            }
      })
}

const foodPatnerLogin= async (req,res)=>{
      const {email ,password}=req.body;

      const isFoodPartnerAvailable= await foodPatnerModel.findOne({email});
      if(!isFoodPartnerAvailable){
            return res.status(401).json({
                  message : "No account of food patner"
            });
      }

      const foodPatner=await bcrypt.compare(password,isFoodPartnerAvailable.password);
      const token=jwt.sign({id : isFoodPartnerAvailable._id},process.env.JWT_SECRET);
      res.cookie("token",token);
      res.json({
            message : "food patner is loggedin",
            foodpatner : {
                  username : isFoodPartnerAvailable.username,
                  email : isFoodPartnerAvailable.email
            }
      });

}

const foodPartnerLogout=(req,res)=>{
      res.clearCookie("token");
      res.json({
            message : "food patner is logout"
      })
}

module.exports= {
      userRegister,
      userLogin,
      userLogout,
      foodPartnerRegister,
      foodPartnerLogout,
      foodPatnerLogin
};