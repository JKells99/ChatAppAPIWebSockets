const bcrypt = require('bcrypt');

const comparePassword = (password, hash) => {
    return bcrypt.compare(password, hash)
}



function checkUserLength(user) {
    return user.length !== 0;
}



module.exports = {
    comparePassword,
    checkUserLength

}