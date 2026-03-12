const mongoose =require('mongoose');

function connectDB(){
      mongoose.connect('mongodb://127.0.0.1:27017/foodview')
      .then(()=>{
            console.log("Database is connected");
      })
      .catch((err)=>{
            console.log("connection error",err);
      });
}

module.exports=connectDB;