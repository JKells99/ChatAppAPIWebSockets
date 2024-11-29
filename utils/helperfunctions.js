const bcrypt = require('bcrypt');

const comparePassword = (password, hash) => {
    return bcrypt.compare(password, hash)
}



function checkUserLength(user) {
    return user.length !== 0;
}

const checkUserIsAdmin = (user) => {
    if(user[0].isadmin === 1){
        return true;
    }

}



module.exports = {
    comparePassword,
    checkUserLength,
    checkUserIsAdmin

}