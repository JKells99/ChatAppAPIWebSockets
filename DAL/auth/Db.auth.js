const mysql = require('mysql2/promise');
const connectToDatabase = async () => {
    try {
        const pool = await mysql.createPool({
            host: 'localhost',
            user: 'root',
            password: 'jordan1234',
            database: 'chat_app',
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0
        });
        console.log('Connected to MySQL database');
        return pool;
    } catch (err) {
        console.error('Error connecting to MySQL database:', err);
        throw err;
    }
};
module.exports = connectToDatabase();