const express = require('express');
const WEbSocket = require('ws');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const db = require('./Dal/user.dal');
const {checkUserLength} = require("./DAL/utils/helperfunctions");

const comparePassword = require('./DAL/utils/helperfunctions').comparePassword;

const app = express();
const session = require('express-session');
const port = 3000;
const secret = 'mysecretkey';

global.debug = true;


app.use(express.json());


app.post('/register', async (req, res) => {
    const {username, password} = req.body;

    await db.registerUser(username, password).then((result) => {
        res.status(200).send('User registered successfully');
    }).catch((err) => {
        res.status(500).send('An error occurred while registering user');
    });
});

app.get("/getAllUsers", async (req, res) => {
    const users = await db.getAllUsers();
    res.status(200).send(users);

});

app.post('/login', async (req, res) => {
    const {username, password} = req.body;
    const user = await db.getUserByUserName(username);

    if (!checkUserLength(user)) {
        if (debug) {
            console.log('User not found');
            res.status(404).send('User not found');
        }
        return;
    }

    const match = comparePassword(password, user[0].password)

    if (match) {

        const token = jwt.sign({username}, secret, {expiresIn: '6h'});

        if (debug) {
            console.log('Token Sent Back To User');
        }
        res.status(200).send(token);
    } else {
        res.status(401).send('Invalid credentials');
    }

});
app.server = app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});

