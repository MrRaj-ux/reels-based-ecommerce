const mongoose =require('mongoose');

function connectDB(){
      mongoose.connect(process.env.MONGO_URI)
      .then(()=>{
            console.log("Database is connected");
      })
      .catch((err)=>{
            console.log("connection error",err);
      });
}

module.exports=connectDB;