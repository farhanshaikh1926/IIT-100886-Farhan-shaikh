const express = require('express')
const dotenv = require('dotenv')
dotenv.config()
const db = require('./db')

const app = express()
app.use(express.json())


app.get("/users", async (req, res) => {
    try {
        const [rows] = await db.execute("SELECT * FROM users")
        res.json(rows)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: "Could not fetch users" })
    }
})

app.get("/users/:user_id", async (req,res)=>{
    const sql ="select * from users where user_id = ?"
    const [rs] = await db.execute(sql,[req.params.user_id])
    if(rs[0])
        res.json(rs[0])
    else
        res.json("user not found")
})

app.get("/users/:email", async (req,res)=>{
   const sql =  "select * from users where email = ?"
   const [rs] = await db.execute(sql,[req.params.email])
   if(rs[0])
    res.json(rs[0])
   else
    res.json("email not found")

})

app.post("/users" ,async (req,res)=>{
    const sql ="insert into users(name,email,password,phone,designation,role) values(?,?,?,?,?,?)"
    const {name,email,password,phone,designation,role} = req.body
    const [rs] = await db.execute(sql,[email,name,password,phone,designation,role])
    if(rs.affectedRows === 1)
        res.json("User saved")
    else
        res.json("User not saved :")
})

app.put("/users/:user_id" , async (req,res)=>{
    const sql = "update users set name = ?,email = ?,password = ?, phone = ?,designation = ?,role = ? where user_id =?"
    const {name,email,password,phone,designation,role} = req.body
    const [rs] = await db.execute(sql,[name,email,password,phone,designation,role,req.params.user_id])
    if(rs.affectedRows===1)
        res.json("book updated")
    else
        res.json("Book not updated")
})
app.patch("/users/:user_id/:status",async(req,res)=>{
    const sql = "update users set status = ? where user_id = ?"
    const [rs] = await db.execute(sql,[req.params.status,req.params.user_id])
    if(rs.affectedRows===1)
        res.json("updated status")
    else
        res.json("id not found")
})

app.delete("/users/:user_id",async (req,res)=>{
    const sql = "delete from users where user_id = ?"
    const [rs] = await db.execute(sql,[req.params.user_id])
    if(rs.affectedRows===1)
        res.json("user deleted")
    else
        res.json("User not found")


})



 
app.listen(5000,()=>{
    console.log("Server is Started on 5000 port")
})