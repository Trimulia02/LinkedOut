const { verifyToken } = require("../helpers/jwt");
const Users = require("../models/users");

async function authentication(req) {
  const authHeader = req.headers.authorization || "";
  if (!authorization) {
    throw new Error("please login first");
  }
  const [type, token] = authorization.split(" ");
  if (type === "Bearer" && !token) {
    throw new Error("invalid token");
  }
  try {
    const decoded = verifyToken(token);
    const user = await Users.userFindById(decoded._id);
    if (!user) {
      throw new Error("User not found");
    }
    return user;
  } catch (err) {
    throw new Error("Invalid or expired token");
  }
}

module.exports = authentication;
