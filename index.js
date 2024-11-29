const express = require('express');

const users = require('./routes/users');

const app = express();
const port = 3000;

global.debug = true;
app.use(express.json());

app.use("/users", users);

app.server = app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});

