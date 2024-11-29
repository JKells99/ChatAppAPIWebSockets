const express = require('express');
const WEbSocket = require('ws');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const db = require('./Dal/user.dal');

const app = express();
const port = 3000;
const secret = 'mysecretkey';

global.debug = true;


app.use(express.json());

app.post('/register', async (req, res) => {
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    await db.registerUser(username, hashedPassword).then((result) => {
        res.status(200).send('User registered successfully');
    }).catch((err) => {
        res.status(500).send('An error occurred while registering user');
    });
});

app.get("/getAllUsers", async (req, res) => {
    const users = await db.getAllUsers();
    res.status(200).send(users);

});



app.server = app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});

