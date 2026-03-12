const foodModel=require('../models/foodModel');

const foodCreates=async (req,res)=>{
      console.log(req.body);
      console.log(req.file);
}

module.exports={
      foodCreates
}