
const jwt = require('jsonwebtoken');
const secret = 'mysecretkey';

// Create and configure WebSocket server
const authenticateWebSocket = (req, res, next) => {
    const token = req.header.user.token;
    if (token) {
        jwt.verify(token, secret, (err, decoded) => {
            if (err) {
                res.status(403).send('Forbidden');
            } else {
                req.user = decoded;
                next();
            }
        });
    } else {
        res.status(401).send('Unauthorized');
    }
};

module.exports = authenticateWebSocket;