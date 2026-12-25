const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config() 

const db =  mysql.createPool({
            host: process.env.DB_Host,
            port: process.env.DB_Port || 3306,
            user: process.env.DB_user,
            password: process.env.DB_pass,
            database: process.env.DB_name,
            allowPublicKeyRetrieval: true
        })
module.exports = db