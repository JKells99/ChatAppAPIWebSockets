const jwt = require('jsonwebtoken');
const secret = 'mysecretkey';

const checkAdmin = (req, res, next) => {
    const token = req.headers.authorization;
    console.log(token);

    if (!token) {
        return res.status(401).send('Unauthorized: No token provided');
    }

    const bearerToken = token.split(' ')[1];

    jwt.verify(bearerToken, secret, (err, decoded) => {
        if (err) {
            return res.status(403).send('Forbidden: Invalid token');
        }

        if (decoded.isadmin) {
            req.user = decoded;
            next();
        } else {
            res.status(403).send('Forbidden: Admin access required');
        }
    });
};

module.exports = checkAdmin;
