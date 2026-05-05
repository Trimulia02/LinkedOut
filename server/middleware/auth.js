const { verifyToken } = require("../helpers/jwt");
function authentication(req) {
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
    return decoded._id;
  } catch (err) {
    throw new Error("Invalid or expired token");
  }
}

module.exports = authentication;
