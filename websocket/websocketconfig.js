const expressWs = require('express-ws');
const jwt = require('jsonwebtoken');
const db = require("../DAL/message.dal");// Ensure this points to your correct DAL path
const ws = require('express-ws');
const secret = 'mysecretkey';

// Initialize WebSocket on the provided Express app
const initializeWebSocket = (app) => {
    const expressWsInstance = expressWs(app);

    // WebSocket authentication middleware
    const authenticateWebSocket = (req, socket, head, next) => {
        const token = req.headers['sec-websocket-protocol'];

        if (token) {
            jwt.verify(token, secret, (err, decoded) => {
                if (err) {
                    socket.destroy(); // Close the socket if the token is invalid
                } else {
                    req.user = decoded;
                    next();
                }
            });
        } else {
            socket.destroy(); // Close the socket if no token is provided
        }
    };
//hi
    // WebSocket route
    app.ws('/chat', (ws, req) => {
        authenticateWebSocket(req, ws, null, () => {
            console.log('New WebSocket connection from', req.user.tokenPayload.username);

            ws.on('message', async (msg) => {
                console.log('Received:', msg);

                const parsedMessage = JSON.parse(msg);
                const userId = req.user.tokenPayload.id;
                const username = req.user.tokenPayload.username;




                if (parsedMessage.type === 'chat') {
                    const chatMessage = parsedMessage.message;


                    try {
                        await db.saveMessage(userId, chatMessage,username);


                        const messages = await db.getAllMessages();



                        expressWsInstance.getWss().clients.forEach((client) => {
                            if (client.readyState === ws.OPEN) {
                                client.send(JSON.stringify({
                                    type: 'allMessages',
                                    messages: messages
                                }));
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
};

module.exports = initializeWebSocket;
