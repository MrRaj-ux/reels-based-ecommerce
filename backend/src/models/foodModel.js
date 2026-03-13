
const mongoose= require('mongoose');

const foodSchema=mongoose.Schema({
      name : {
            type : String,
            required : true
      },
      video : {
            type : String,
            required : true
      },
      description : {
            type : String
      },
      foodpatner : {
            type : mongoose.Schema.Types.ObjectId,
            ref : "foodPatner"
      }
});

module.exports=mongoose.model('foodModel',foodSchema);