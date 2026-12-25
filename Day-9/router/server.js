const express = require('express')
const dotenv = require('dotenv')
dotenv.config()
 const usersRouter = require('./users')
 const coursesRouter = require('./courses')

 const app = express()
 app.use(express.json())
 app.use("/users",usersRouter)
 app.use("/courses",coursesRouter)

 app.listen(5000,()=>{
    console.log("server started at port 5000")
 })
