const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")




async function registerController(req, res){
    const {username, email, password} = req.body

    const isUsername = await userModel.findOne({
        username
    })

    if(isUsername){
        return res.status(409).json({
            message: "username already exsit"
        })
    }

    const user = await userModel.create({
        username,
        email,
        password: await bcrypt.hash(password, 10)
    })

    const token = jwt.sign({id:user._id}, process.env.JWT_SECRET)

    res.cookie("token", token)
    res.status(201).json({
        message: "user successfully created"

    })

}

async function loginController(req, res){
    const {username, password} = req.body
    const isUser = await userModel.findOne({
        username
    })

    if(!isUser){
         return res.status(401).json({
            message: "username not found"
        })
    }
    const ispassword = await bcrypt.compare(password, isUser.password)

    if(!ispassword){
        return res.status(401).json({
            message: "user pass not found"
        })
    }

    const token = jwt.sign({id:isUser._id},process.env.JWT_SECRET)

    res.cookie("token", token)

     res.status(201).json({
        message: "user login successfully"

    })
}

module.exports = {
    registerController,
    loginController
}