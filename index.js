const express = require('express');

const users = require('./routes/users');
const ws = require('express-ws');
const authenticateWebSocket = require("./websocket/websocketconfig");
const {saveMessage, getAllMessages} = require("./DAL/message.dal");
const {response} = require("express");


const app = express();
const expressWsInstance = ws(app);
const port = 3000;

global.debug = true;
app.use(express.json());

app.use("/users", users);

app.ws('/chat', (ws, req) => {
    authenticateWebSocket(req, ws, null, () => {
        console.log('New WebSocket connection from', req.user.tokenPayload.username);
        ws.on('message', async (msg) => {
            console.log('Received:', msg);
            const parsedMessage = JSON.parse(msg);
            const userId = req.user.tokenPayload.id;
            if (parsedMessage.type === 'chat') {
                const chatMessage = parsedMessage.message;
                try {
                    await saveMessage(userId, chatMessage);
                    const messages = await getAllMessages();
                    expressWsInstance.getWss().clients.forEach((client) => {
                        if (client.readyState === ws.OPEN) {
                            client.send(JSON.stringify({type: 'allMessages', messages: messages}));
                        }
                    });
                } catch (err) {
                    console.error('Error saving message:', err);
                }
            }
        });
        ws.on('close', () => {
            console.log('WebSocket connection closed');
        });
    });
});

app.listen(port, () => {
    console.log(`Server started on port ${port}`);
});






