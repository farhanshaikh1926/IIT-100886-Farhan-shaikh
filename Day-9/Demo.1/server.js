const express = require('express')
const dotenv = require('dotenv')
dotenv.config()
const db = require('./db')
const util = require('./util')

const app = express()
app.use(express.json())

app.get("/users", async (req,res)=>{
    const sql = "select * from users"
    const [rs] = await db.execute(sql)
    res.json(success(rs))
})
app.get("/users/:user_id" , async (req,res)=>{
    const sql = "select * from users where user_id = ?"
    const [rs] = await db.execute(sql,[req.params.user_id])
    if(rs[0])
        res.json(success(rs[0]))
    else
        res.json(error("user not found"))
    
})
app.listen(5000,()=>{
    console.log("server started on port 5000")
})