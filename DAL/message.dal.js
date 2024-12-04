
const db = require('../DAL/auth/Db.auth');
const saveMessage = async (userId, message,username) => {
    try {
        const connection = await db;
        const [data] = await connection.query('INSERT INTO messages (user_id, message,username) VALUES (?, ?,?)', [userId, message,username]);
        if(debug){
            console.log('Message Saved!:');
        }
        return data;
    } catch (err) {
        console.error('Error saving message:', err);
        throw err;
    }
}

const getAllMessages = async () => {
    try {
        const connection = await db;
        const [data] = await connection.query('SELECT * FROM messages');
        if(debug){
            console.log('Fetched all messages!:');
            console.table(data)
        }
        return data;
    } catch (err) {
        console.error('Error fetching messages:', err);
        throw err;
    }

}


module.exports = {
    saveMessage,
    getAllMessages
}