const express = require('express');

const users = require('./routes/users');
const chat = require('./routes/chatrouter');
const ws = require('express-ws');
const authenticateWebSocket = require("./websocket/websocketconfig");


const app = express();
ws(app);
const port = 3000;

global.debug = true;
app.use(express.json());

app.use("/users", users);
app.use("/chat", chat);

app.listen(port, () => {
    console.log(`Server started on port ${port}`);
});

app.ws('/chat', authenticateWebSocket, (ws, req) => {
    console.log('New WebSocket connection from', req.user.username);
    ws.on('message', (msg) => {
        console.log('Received:', msg);
        ws.send(`Echo: ${msg}`);
    });
    ws.on('close', () => {
        console.log('WebSocket connection closed');
    });
});




