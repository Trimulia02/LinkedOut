const {hash, compare} = require("bcryptjs");

const saltRounds = 10;

async function hashPassword(password){
    const hashedPassword = await hash(password, saltRounds);
    return hashedPassword;
}

async function comparePassword(password, hashedPassword){
    const isMatch = await compare(password, hashedPassword);
    return isMatch;
}

module.exports = {hashPassword, comparePassword}