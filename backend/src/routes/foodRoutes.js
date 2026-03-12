const express =require('express');
const router=express.Router();
const foodCreates =require('../contoller/foodCreate');
const authFoodPatnerMiddleware =require('../middleware/authFoodPatnerMiddleware');
const multer =require('multer');

const upload=multer({
      storage : multer.memoryStorage()
});

router.post('/',authFoodPatnerMiddleware,upload.single("video"),foodCreates.foodCreates);

module.exports=router;