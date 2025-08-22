const express = require("express");
const userModel = require("../models/user.model");
const jwt  = require('jsonwebtoken')
const { registerController, loginController  } = require('../controllers/auth.controller')

const router = express.Router()

router.post('/register', registerController)

router.post('/login', loginController)

router.get('/user', async (req, res)=>{
    const { token } = req.cookies;

    if(!token){
        return res.status(401).json({
            massage: "token not valid"
        })
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        console.log(decoded)
        const user = await userModel.findOne({
            _id: decoded.id
        }).select("-password -_v")

        res.status(200).json({
            user
        })

    }catch (error){
        return res.status(401).json({
            massage: "token not valid"
        })
    }
   
})

router.get('/logout', async (req, res)=>{
 res.clearCookie("token")

 res.status(200).json({
     message: "user successfully logged out"
 })

})

module.exports = router;