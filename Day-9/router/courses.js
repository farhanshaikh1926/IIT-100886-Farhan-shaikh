const express = require('express')
const db = require('./db')
const {success,error} = require('./utils')

const router = express.Router()

router.get("/",async(req,res)=>{
    const sql = "select * from courses"
    const [rs] = await db.execute(sql)
    res.json(success(rs))
})

router.get("/:course_id",async(req,res)=>{
    const sql = "select * from courses where course_id =?"
    const [rs] = await db.execute(sql,[req.params.course_id])
    if(rs[0])
        res.json(success(rs))
    else
        res.json(error("Invalid Course ID"))
})

router.post("/",async(req,res)=>{
    const sql = "insert into courses(course_id,course_name,description,start_date,end_date,total_planned_hours,status) values(?,?,?,?,?,?,?)"
    const {course_id,course_name,description,start_date,end_date,total_planned_hours,status} = req.body
    const [rs] = await db.execute(sql,[course_id,course_name,description,start_date,end_date,total_planned_hours,status])
    if(rs.affectedRows===1)
        res.json(success({course_id:rs.insertId,course_name,description,start_date,end_date,total_planned_hours,status}))
    else
        res.json(error("course not saved"))
})

router.put("/:course_id",async(req,res)=>{
    const sql = "update courses set course_name = ?,description = ?,start_date = ?,end_date = ?,total_planned_hours = ?,status =? where course_id = ?"
    const {course_name,description,start_date,end_date,total_planned_hours,status} = req.body
    const [rs] = await db.execute(sql,[course_name,description,start_date,end_date,total_planned_hours,status,req.params.course_id])
    if(rs.affectedRows===1)
        res.json(success(rs.affectedRows))
    else
        res.json(error("course description is not updated"))
})
router.patch("/:course_id",async(req,res)=>{
    const sql = "update courses set course_name = ? where course_id = ?"
    const {course_name} = req.body
    const [rs] = await db.execute(sql,[req.params.course_name,req.params.course_id])
    if(rs.affectedRows===1)
        res.json(success(rs))
    
})
module.exports = router