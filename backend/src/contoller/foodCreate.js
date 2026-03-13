const foodModel=require('../models/foodModel');
const { v4: uuidv4 } = require('uuid');
const storageFile =require('../services/storageService');

const foodCreates=async (req,res)=>{
      //console.log(req.body);
      //console.log(req.file);
      const {name , description}=req.body;
      const uploadFiles=await storageFile.uploadFile(req.file.buffer,uuidv4());
      console.log(uploadFiles);
      
      const foodItemCreate=await foodModel.create({
            name,
            video : uploadFiles.url,
            description,
            foodpatner : req.foodPatner._id
      });

      res.status(201).json({
            message : "your item is created",
            food :foodItemCreate
      });
}

const getFoodItems=async (req,res)=>{
      const foodItems=await foodModel.find();
      
      res.json({
            message : "Here is your food items",
            foodItems
      });
}

module.exports={
      foodCreates,
      getFoodItems
}