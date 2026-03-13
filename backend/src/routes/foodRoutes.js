const express =require('express');
const router=express.Router();
const foodcreates =require('../contoller/foodCreate');
const authMiddleware =require('../middleware/authFoodPatnerMiddleware');
const multer =require('multer');

const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post('/',authMiddleware.foodPatnerMiddleware,upload.single("video"),foodcreates.foodCreates);

router.get('/',authMiddleware.authUserMiddleware,foodcreates.getFoodItems)

module.exports=router;