const db = require('../DAL/auth/Db.auth');
const {hash} = require("bcrypt");

const getAllUsers = async () => {
    try {
        const connection = await db;
        const [data] = await connection.query('SELECT * FROM users');
        if(debug){
            console.log('Fetched all users!:');
            console.table(data)
        }
        return data;
    } catch (err) {
        console.error('Error fetching users:', err);
        throw err;
    }
};

const registerUser = async (username, password) => {
    const connection = await db;
    const hashedPassword = await hash(password, 10);
    try {
        const [data] = await connection.query('INSERT INTO users (username, password) VALUES (?, ?)', [username, hashedPassword]);
        if(debug){
            console.log('Fetched User Registered!:');

        }
        return data;
    } catch (err) {
        console.error('Error registering user:', err);
        throw err;
    }
}

const getUserByUserName = async (username) => {
    try {
        const connection = await db;
        const [data] = await connection.query('SELECT * FROM users WHERE username = ?', [username]);
        if(debug){
            console.log('Fetched user by username!:');

        }
        return data;
    } catch (err) {
        console.error('Error fetching user by username:', err);
        throw err;
    }

}

module.exports = {
    getAllUsers,
    registerUser,
    getUserByUserName
}