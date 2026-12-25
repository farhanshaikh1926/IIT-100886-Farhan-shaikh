const express = require('express')
const db = require('./db')
const {success,error} = require('./utils')

const router = express.Router()

router.get("/", async(req,res)=>{
    const sql = "select * from users"
    const [rs] = await db.execute(sql)
    res.json(success(rs))
})

router.get("/:user_id",async(req,res)=>{
    const sql = "select * from users where user_id = ?"
    const [rs] = await db.execute(sql,[req.params.user_id])
    if(rs[0])
        res.json(success(rs[0]))
    else
        res.json(error("user id not found"))
})

module.exports = router