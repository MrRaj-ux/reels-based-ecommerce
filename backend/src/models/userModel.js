const mongoose=require('mongoose');

const userSchema=mongoose.Schema({
      username : {
            type : String,
            required : true
      },
      emial : {
            type : String,
            required : true,
            unique : true
      },
      password  : String
},{
      timestamps : true
});

module.exports=mongoose.model('user',userSchema);