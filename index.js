const express = require('express');

const users = require('./routes/users');
const ws = require('express-ws');
const authenticateWebSocket = require("./websocket/websocketconfig");
const initiliazeWebSocket = require("./websocket/websocketconfig");
const {response} = require("express");


const app = express();
const expressWsInstance = ws(app);

const cors = require('cors');
app.use(cors());
const port = 3000;

global.debug = true;
app.use(express.json());

const corsOptions = {
    origin: 'http://localhost:5173',
    optionsSuccessStatus: 200,
};

app.use("/users",cors(corsOptions), users);

initiliazeWebSocket(app);

app.listen(port, () => {
    console.log(`Server started on port ${port}`);
});






