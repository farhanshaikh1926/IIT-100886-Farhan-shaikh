const Jwt = require('jsonwebtoken')
const dotenv = require('dotenv')
dotenv.config()
const {success , error} = require('./utils')
const authenticate = (req,res,next)=>{
    const token =   req.headers.authorization?.split(' ')[1]
    if(!token){
        res.json(error("Invalid token"))
        return
    }
    req.user = Jwt.verify(token,process.env.JWT_SECRETKEY)
    console.log("new req:",req.url,"by user",req.user)

    next()
    

}
//authrize is a function that return middleware function
const authorize = (...roles)=>{
    return (req,res,next)=>{
        if(!roles.includes(req.user.role)){
            res.json(error("Forbidden"))
            return
        }
        //if role is available in the list ,call the route/next middleware    
        next()
    }
}
module.exports = {authenticate,authorize}