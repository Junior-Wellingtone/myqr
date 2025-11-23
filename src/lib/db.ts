import mysql from 'mysql2/promise'

const pool = mysql.createPool({
    host: 'localhost',
    user: 'div',
    password: '1234',
    database: 'my_db',
    port: 3306,
})

export default pool