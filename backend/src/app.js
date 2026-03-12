//create server
const express =require('express');
const app=express();
const cookieParser=require('cookie-parser');
const authRoutes=require('./routes/auth.routes');
const foodRoutes=require('./routes/foodRoutes');

app.use(express.json());
app.use(express.urlencoded({extended : true}));
app.use(cookieParser());

app.get('/',(req,res)=>{
      res.send("hello to the project");
});

app.use('/api/auth',authRoutes);
app.use('/api/food',foodRoutes);

module.exports=app;