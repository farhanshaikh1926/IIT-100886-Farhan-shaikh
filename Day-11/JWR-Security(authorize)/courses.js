const express = require('express')
const dotenv = require('dotenv')
dotenv.config()
const db = require('./db')
const{success , error} = require('./utils')
const router = express.Router()

router.get("/",async(req,res)=>{
    const sql = "select * from courses"
    const [rs] = await db.execute(sql)
    res.json(success(rs))
})
module.exports = router