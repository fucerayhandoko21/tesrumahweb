import mysql from "mysql/promise";

const pool = mysql.createConnection({
    host : "localhost",
    user :'root',
    password : "",
    database : "tes"
})

export default pool