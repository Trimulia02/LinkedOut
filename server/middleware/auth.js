const { verifyToken } = require("../helpers/jwt");
const Users = require("../models/users");

async function authorization(req) {
  const authHeader = req.headers.authorization || "";
  if (!authHeader) {
    return null;
  }
  const [type, token] = authHeader.split(" ");
  if (type !== "Bearer" || !token) {
    throw new Error("Invalid token");
  }

  try {
    const decoded = verifyToken(token);
    const user = await Users.findById(decoded.id);
    if (!user) {
      throw new Error("User not found");
    }
    return user;
  } catch (error) {
    throw new Error("Invalid or expired token");
  }
}

module.exports = authorization;
