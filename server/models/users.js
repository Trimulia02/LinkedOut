const { dataBase } = require("../config/mongo");
const { ObjectId } = require("mongodb");
const { hashPassword } = require("../helpers/bcrypt");

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

class Users {
  static collection() {
    return dataBase.collection("users");
  }

  static async create(user) {
    if (!user?.name || !user?.username || !user?.email || !user?.password) {
      throw new Error("All field must be filled");
    }

    const name = user.name.trim();
    const username = user.username.trim();
    const email = user.email.trim().toLowerCase();
    const password = user.password.trim();

    if (!name) {
      throw new Error("Name must be filled");
    }

    if (!username) {
      throw new Error("Username must be filled");
    }

    if (!email) {
      throw new Error("Email must be filled");
    }

    if (!password) {
      throw new Error("Password must be filled");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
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
    return this.collection().findOne({ _id: new ObjectId(String(id)) });
  }

  static async findProfileById(id) {
    const [user] = await this.collection()
      .aggregate([
        { $match: { _id: new ObjectId(String(id)) } },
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
    if (!keyword) {
      throw new Error("Keyword must be filled");
    }

    const escaped = escapeRegExp(keyword.trim());
    const regex = new RegExp(escaped, "i");

    return this.collection()
      .find({ $or: [{ name: regex }, { username: regex }] })
      .toArray();
  }

  static async findByUsername(username) {
    if (!username) {
      throw new Error("Username must be filled");
    }

    return this.collection().findOne({ username: username.trim() });
  }
}

module.exports = Users;
