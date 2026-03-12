const express =require('express');
const router=express.Router();
const authControl =require('../contoller/auth.controller');

router.post('/user/register',authControl.userRegister);
router.post('/user/login',authControl.userLogin);
router.get('/user/logout',authControl.userLogout);

router.post('/foodpatner/register',authControl.foodPartnerRegister);
router.post('/foodpatner/login',authControl.foodPatnerLogin);
router.get('/foodpatner/logout',authControl.foodPartnerLogout);

module.exports=router;
