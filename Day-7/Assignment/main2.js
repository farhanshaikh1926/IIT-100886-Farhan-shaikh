const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config() 

const db =  mysql.createPool({
            host: process.env.DB_Host,
            port: process.env.DB_Port || 3306,
            user: process.env.DB_user,
            password: process.env.DB_pass,
            database: process.env.DB_name
        })
// 1. getallcourse
async function displayallcourse(){
    const res ="select * from courses"
    const[r] =await db.execute(res)
    console.log(r)
}
displayallcourse()

// 2.getcoursebyid
async function getcourseByID(course_id){
    const res =`select  * from courses where course_id =?`
    const [e] = await db.execute(res,[course_id])
    console.log(e)
}
getcourseByID(2)

//3.createcourse
// async function createcourse(course_name,descrition,start_date,end_date,total_planned_hours){
//     const sql = `INSERT INTO courses
//         (course_name, description, start_date, end_date, total_planned_hours)
//         VALUES (?, ?, ?, ?, ?)`;
//     const [rs] =await db.execute(sql,[course_name,descrition,start_date,end_date,total_planned_hours])
//     console.log(rs)
// }
// createcourse('c','Structure oriented language','2027-04-01','2027-05-01',90)

//4.update course
// async function updatecourse(course_id,course_name,description,start_date,end_date,total_planned_hours){
//     const sql = `update courses
//     set course_name = ?,description = ?,start_date = ?,end_date = ?,total_planned_hours = ?
//     where course_id = ?`
//     const [rs] =await db.execute(sql,[course_name,description,start_date,end_date,total_planned_hours,course_id])
//     console.log(rs.affectedRows)


// }
// updatecourse(2,"llM","intro to opensource","2027-06-01","2027-07-01",120)

//5.updatecoursestatus
// async function updatecoursesstatus(course_id,status){
//     const sql = `update courses
//     set status = ?
//     where course_id = ?`
//     const [rs] =await db.execute(sql,[status,course_id])
//     console.log(rs.affectedRows)


// }
// updatecoursesstatus(2,"completed")

// async function deletecourse(course_id) {
//     const sql = "delete from courses where course_id = ?"
//     const [rs] = await db.execute(sql,[course_id])
//     console.log(rs.affectedRows || null)
    
    
// }
// deletecourse(3)