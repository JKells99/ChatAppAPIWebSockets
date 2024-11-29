const express = require('express');
const authenticateJWT = require('../utils/middlewares/verifyjwt');
const db = require('../DAL/message.dal');
const checkAdmin = require("../utils/middlewares/checkisadmin");
const router = express.Router();

router.post('/sendmessage', authenticateJWT, async (req, res) => {
    const {message,user_id} = req.body;


    try {
        await db.saveMessage(user_id, message);
        res.status(200).send('Message sent successfully');

    } catch (err) {
        console.error('Error sending message:', err);
    }

});

router.get('/getallmessages', authenticateJWT,checkAdmin, async (req, res) => {
    try {
        const messages = await db.getAllMessages();
        res.status(200).send(messages);
    } catch (err) {
        console.error('Error fetching messages:', err);
    }
});



module.exports = router;
