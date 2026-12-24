const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config() // loads .env contents into process's environment

const db =  mysql.createPool({
            host: process.env.DB_Host,
            port: process.env.DB_Port || 3306,
            user: process.env.DB_user,
            password: process.env.DB_pass,
            database: process.env.DB_name
        })
async function displayAllemployee(){
    const res = "Select * from books"
    const [a] = await db.execute(res)
    console.log(a)
}
displayAllemployee()

