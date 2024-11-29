const jwt = require('jsonwebtoken');
const secret = 'mysecretkey';

const authenticateWebSocket = (req, socket, head, next) => {
    const token = req.headers['sec-websocket-protocol'];
    if (token) {
        jwt.verify(token, secret, (err, decoded) => {
            if (err) {
                socket.destroy();
            } else {
                req.user = decoded;
                next();
            }
        });
    } else {
        socket.destroy();
    }
}


module.exports = authenticateWebSocket;