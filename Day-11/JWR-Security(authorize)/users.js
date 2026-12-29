const express = require('express')
const dotenv = require('dotenv')
dotenv.config()
const {success , error} = require('./utils')
const db = require('./db')
const Jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')


const router = express.Router()
router.post("/signin", async(req,res)=>{
    const sql = "select * from users where email = ?"
    const {email,password} = req.body
    const [rs] = await db.execute(sql,[email])
    if(rs.length == 0){
        res.json(error("Invalid Email or Password"))
        return 
    } 
    const user = rs[0]
    const encpasswd = user.password
    const isMatched = await bcrypt.compare(password,encpasswd)
    if(isMatched){
        const token = Jwt.sign({user_id:user.user_id,role:user.role},process.env.JWT_Secretkey)
        res.json(success({token,user_id:user.user_id,user_name:user.user_name,email:user.email}))
    }
    else
        res.json(error("Invalid Email or Password"))
                

})
module.exports = router