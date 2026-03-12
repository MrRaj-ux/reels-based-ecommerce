//create server
const express =require('express');
const app=express();

app.use(express.json());

app.get('/',(req,res)=>{
      res.send("hello to the project");
})

module.exports=app;