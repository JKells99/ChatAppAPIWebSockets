const express = require('express');
const jwt = require('jsonwebtoken');
const db = require('../DAL/user.dal');
const {comparePassword, checkUserLength, checkUserIsAdmin} = require("../utils/helperfunctions");
const checkAdmin = require("../utils/middlewares/checkisadmin");
const router = express.Router();

const secret = 'mysecretkey';


router.post('/register', async (req, res) => {
    const {username, password} = req.body;

    await db.registerUser(username, password).then((result) => {
        res.status(200).send('User registered successfully');
    }).catch((err) => {
        res.status(500).send('An error occurred while registering user');
    });
});

router.get("/getAllUsers", checkAdmin, async (req, res) => {
    const users = await db.getAllUsers();
    res.status(200).send(users);

});

router.post('/login', async (req, res) => {
    const {username, password} = req.body;
    const user = await db.getUserByUserName(username);

    if (!checkUserLength(user)) {
        if (debug) {
            console.log('User not found');
            res.status(404).send('User not found');
        }
        return;
    }

    const admin = checkUserIsAdmin(user)

    const match = comparePassword(password, user[0].password)

    if (match) {
        const tokenPayload = { id: user[0].id, username: user[0].username, isAdmin: admin };


        const token = jwt.sign({ tokenPayload}, secret, { expiresIn: '6h' })

        if (debug) {
            console.log('Token Sent Back To User');
            console.log(token);
        }
        res.status(200).send(token);
    } else {
        res.status(401).send('Invalid credentials');
    }

});

module.exports = router;