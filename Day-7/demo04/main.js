const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

const db = mysql.createPool({
            host: process.env.DB_Host,
            port: process.env.DB_port || 3306,
            user: process.env.DB_user,
            password: process.env.DB_pass,
            database: process.env.DB_name,
            connectionLimit: 10,
            waitForConnections: true
        })
async function updatename(id,author) {
    const sql = "update books set author  = ? Where id = ?"
    const [res] =await db.execute(sql, [author,id])
    
    console.log(res.affectedRows)
    
    
}
updatename(1002,"ayn rand");