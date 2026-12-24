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
//--1.get all users
// async function getallusers(){
//     const sql = `select * from users`
//     const [rs] =await db.execute(sql)
//     console.log(rs)
// }
// getallusers()

//2.getuserbyid
// async function getuserbyid(user_id){
//     const sql = `select * from users
//     where user_id = ?`
//     const[rs] =await db.execute(sql,[user_id])
//     console.log(rs)
// }
// getuserbyid(2)

// -- 3.getuserbyemail
// async function getuserbyemail(email){
//    const sql =  `select * from users
//     where email = ?`
//     const [rs] = await db.execute(sql,[email])
//     console.log(rs)
// }
// getuserbyemail("amit1@example.com")

// //--4create users
// async function createusers(name,email,password,phone,designation,role){
//     const sql = `insert into 
//     users(name,email,password,phone,designation,role)
//     values(?,?,?,?,?,?)`
//     const [rs] = await db.execute(sql,[name,email,password,phone,designation,role])
//     console.log(rs.affectedRows)
    
// }
// createusers("farhan","farhan@example.com","demo999","135791357","Developer","Admin")

//5.updateuser
// async function updatecourse(user_id,name,phone,designation){
//     const sql = `update users
//     set name = ?,phone = ?,designation = ?
//     where user_id = ?`
//     const [rs] =await db.execute(sql,[name,phone,designation,user_id])
//     console.log(rs.affectedRows)


// }
// updatecourse(2,"farooq","9876543212","Freelancer")

//6.updateuserstatus
//  async function updateuserstatus(user_id,status){
//     const sql = `update users
//     set status = ?
//     where user_id = ?`
//     const [rs] =await db.execute(sql,[status,user_id])
//     console.log(rs.affectedRows)


// }
// updateuserstatus(2,"inactive")

//7.deleteuser(userid)
async function deleteusers(user_id){
    const sql = `delete from users
    where user_id = ?`
    const [rs] = await db.execute(sql,[user_id])
    console.log(rs.affectedRows)
}
deleteusers(5)