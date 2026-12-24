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






//--get all moodules
// async function getallmodule(){
//     const sql = `select * from modules`
//     const [rs] =await db.execute(sql)
//     console.log(rs)
// }
// getallmodule()

//-- getmodulebyid
// async function getmodulebyid(module_id){
//     const sql = `select * from modules
//     where module_id = ?`
//     const[rs] =await db.execute(sql,[module_id])
//     console.log(rs)
// }
// getmodulebyid(2)

// -- getmodulebucourse
// async function getmodulebucourse(course_id){
//    const sql =  `select * from modules
//     where course_id = ?`
//     const [rs] = await db.execute(sql,[course_id])
//     console.log(rs)
// }
// getmodulebucourse(4)

// --createmodule
async function createmodule(course_id,module_name,description,planned_hours){
    const sql = `insert into 
    modules(course_id,module_name,description,planned_hours)
    values(?,?,?,?)`
    const [rs] = await db.execute(sql,[course_id,module_name,description,planned_hours])
    console.log(rs.affectedRows)
    
}
createmodule(6,"RAG","Open source",105)

// --updatemodule
// async function updatemodule(module_id,module_name,description,planned_hours){
//     const sql = `update modules
//     set module_name = ?,description = ?,planned_hours = ?
//     where module_id = ?`
//     const [rs] =await db.execute(sql,[module_name,description,planned_hours,module_id])
//     console.log(rs.affectedRows)


// }
// updatemodule(2,"javabasic","intro to java",30)

// --updatemodulestatus
// async function updatemodulestatus(module_id,status){
//     const sql = `update modules
//     set status = ?
//     where module_id = ?`
//     const [rs] =await db.execute(sql,[status,module_id])
//     console.log(rs.affectedRows)


// }
// updatemodulestatus(2,"completed")

// --deletemodulestatus
// async function deletemodule(module_id){
//     const sql = `delete from modules
//     where module_id = ?`
//     const [rs] = await db.execute(sql,[module_id])
//     console.log(rs.affectedRows)
// }
// deletemodule(5)



