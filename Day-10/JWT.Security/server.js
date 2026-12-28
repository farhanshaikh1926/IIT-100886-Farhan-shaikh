const express = require('express')
const dotenv = require('dotenv')
dotenv.config()
const app = express()
const userRouter = require('./users')
const coursesRouter = require('./courses')
const { error } = require('./utils')


app.use(express.json())
app.use("/users",userRouter)
app.use("/courses",coursesRouter)

app.use((err,req,res,next)=>{
    console.log("ERROR",err)
    res.json(error(err.message))
})

app.listen(process.env.PORT,(err)=>{
    console.log(`Server started at ${process.env.PORT}`)
})