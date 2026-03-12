const express =require('express');
const router=express.Router();
const authControl =require('../contoller/auth.controller');

router.post('/user/register',authControl.userRegister);
router.post('/user/login',authControl.userLogin);
router.post('/user/logout',authControl.userLogout);

module.exports=router;
