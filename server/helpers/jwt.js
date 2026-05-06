const { sign, verify } = require("jsonwebtoken");

const secretKey = process.env.JWT_SECRET;

async function generateToken(payload) {
  const token = await sign(payload, secretKey);
  return token;
}

async function verifyToken(token) {
  const decoded = await verify(token, secretKey);
  return decoded;
}

module.exports = { generateToken, verifyToken };
