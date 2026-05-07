const { dataBase } = require("../config/mongo");
const { hashPassword } = require("../helpers/bcrypt");
const { toObjectId } = require("../utils/objectId");
const {
  isValidEmail,
  requireString,
} = require("../utils/validators");

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

class Users {
  static collection() {
    return dataBase.collection("users");
  }

  static async create(user) {
    const name = requireString(user?.name, "Name must be filled");
    const username = requireString(user?.username, "Username must be filled");
    const email = requireString(user?.email, "Email must be filled")
      .toLowerCase();
    const password = requireString(user?.password, "Password must be filled");

    if (!isValidEmail(email)) {
      throw new Error("Invalid email format");
    }

    if (password.length < 5) {
      throw new Error("Password must be at least 5 characters");
    }

    const [emailExist, usernameExist] = await Promise.all([
      this.collection().findOne({ email }),
      this.collection().findOne({ username }),
    ]);

    if (emailExist) {
      throw new Error("Email already exist");
    }

    if (usernameExist) {
      throw new Error("Username already exist");
    }

    const payload = {
      name,
      username,
      email,
      password: await hashPassword(password),
    };
    const result = await this.collection().insertOne(payload);

    return {
      insertedId: result.insertedId,
      ...payload,
    };
  }

  static async findById(id) {
    const objectId = toObjectId(id, "user id");

    return this.collection().findOne({ _id: objectId });
  }

  static async findProfileById(id) {
    const objectId = toObjectId(id, "user id");

    const [user] = await this.collection()
      .aggregate([
        { $match: { _id: objectId } },
        {
          $lookup: {
            from: "follow",
            localField: "_id",
            foreignField: "followingId",
            as: "followerLinks",
          },
        },
        {
          $lookup: {
            from: "follow",
            localField: "_id",
            foreignField: "followerId",
            as: "followingLinks",
          },
        },
        {
          $lookup: {
            from: "users",
            localField: "followerLinks.followerId",
            foreignField: "_id",
            as: "followers",
          },
        },
        {
          $lookup: {
            from: "users",
            localField: "followingLinks.followingId",
            foreignField: "_id",
            as: "followings",
          },
        },
        {
          $project: {
            password: 0,
            "followers.password": 0,
            "followings.password": 0,
            followerLinks: 0,
            followingLinks: 0,
          },
        },
      ])
      .toArray();

    return user || null;
  }

  static async search(keyword) {
    const normalizedKeyword = requireString(keyword, "Keyword must be filled");
    const escaped = escapeRegExp(normalizedKeyword);
    const regex = new RegExp(escaped, "i");

    return this.collection()
      .find({ $or: [{ name: regex }, { username: regex }] })
      .toArray();
  }

  static async findByUsername(username) {
    const normalizedUsername = requireString(username, "Username must be filled");

    return this.collection().findOne({ username: normalizedUsername });
  }
}

module.exports = Users;
