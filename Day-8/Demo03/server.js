const express = require("express")
const dotenv = require("dotenv")
dotenv.config()

const app = express()

app.use(express.json())



app.get("/",(req,res) =>{
    res.send("Hello from express")
})
app.get("/greet",(req,res) =>{
    res.send("Good Morning Everyone!")
})

app.get("/product",(req,res)=>{
    res.json({
        id : 1,
        tittle : "sunbeam",
        price : 423
    })
})

app.post("/product",(req,res)=>{
    console.log("new product recived",req.body)
    res.send("product saved")
})

app.listen(5000, () => {
    console.log("Server is running on port 5000")
})