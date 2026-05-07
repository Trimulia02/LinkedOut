const { sign, verify } = require("jsonwebtoken");

const secretKey = process.env.JWT_SECRET;
function getSecretKey() {
  if (!secretKey) {
    throw new Error("JWT_SECRET is not defined");
  }
  return secretKey;
}

function generateToken(payload) {
  return sign(payload, getSecretKey());
}

function verifyToken(token) {
  return verify(token, getSecretKey());
}

module.exports = { generateToken, verifyToken };
