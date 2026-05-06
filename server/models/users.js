const { dataBase } = require("../config/mongo");
const { ObjectId } = require("mongodb");
const { hashPassword } = require("../helpers/bcrypt");

class Users {
  static collection() {
    return dataBase.collection("users");
  }
  static async createdUser(user) {
    const emailExist = await this.collection().findOne({ email: user.email });
    if (emailExist) {
      throw new Error("Email already exist");
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(user.email)) {
      throw new Error("Invalid email format");
    }
    const usernameExist = await this.collection().findOne({
      username: user.username,
    });
    if (usernameExist) {
      throw new Error("Username already exist");
    }
    if (user.password.length < 5) {
      throw new Error("Password must be at least 5 characters");
    }
    const hashedPassword = await hashPassword(user.password);
    user.password = hashedPassword;
    const result = await this.collection().insertOne(user);
    return result;
  }
  static async userFindById(id) {
    const objectId = typeof id === "string" ? new ObjectId(id) : id;
    const user = await this.collection().findOne({ _id: objectId });
    return user;
  }
  static async userFindByUsername(username) {
    const user = await this.collection().findOne({ username: username });
    return user;
  }
}
module.exports = Users;
