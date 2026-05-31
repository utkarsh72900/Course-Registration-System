const mysql = require('mysql2/promise');
const path = require('path');

require('dotenv').config({ path: path.join(__dirname, '.env') });

async function run() {
    let connection;
    try {
        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        console.log("Connected successfully!");
        const [courseCols] = await connection.query("DESCRIBE courses;");
        console.log("Columns in courses table:");
        console.table(courseCols);

        const [userCols] = await connection.query("DESCRIBE users;");
        console.log("Columns in users table:");
        console.table(userCols);
    } catch (err) {
        console.error("Error:", err);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

run();
