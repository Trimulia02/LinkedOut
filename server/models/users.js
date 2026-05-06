const { dataBase } = require("../config/mongo");
const { ObjectId } = require("mongodb");
const { hashPassword } = require("../helpers/bcrypt");

class Users {
  static collection() {
    return dataBase.collection("users");
  }
  static async createdUser(user) {
    if (!user?.username) {
      throw new Error("Username must be filled");
    }
    if (!user?.email) {
      throw new Error("Email must be filled");
    }
    if (!user?.password) {
      throw new Error("Password must be filled");
    }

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
    let objectId;
    try {
      objectId = typeof id === "string" ? new ObjectId(id) : id;
    } catch (err) {
      throw new Error("Invalid user id");
    }
    const user = await this.collection().findOne({ _id: objectId });
    return user;
  }

  static async searchByKeyword(keyword) {
    if (!keyword) {
      throw new Error("Keyword must be filled");
    }
    const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(escaped, "i");
    const users = await this.collection()
      .find({ $or: [{ name: regex }, { username: regex }] })
      .toArray();
    return users;
  }
  static async userFindByUsername(username) {
    const user = await this.collection().findOne({ username: username });
    return user;
  }
}
module.exports = Users;
