const { dataBase } = require("../config/mongo");
const { toObjectId } = require("../utils/objectId");

class Follow {
  static collection() {
    return dataBase.collection("follow");
  }

  static async findAllWithUsers() {
    return this.collection()
      .aggregate([
        { $sort: { createdAt: -1, _id: -1 } },
        {
          $lookup: {
            from: "users",
            localField: "followerId",
            foreignField: "_id",
            as: "follower",
          },
        },
        {
          $unwind: {
            path: "$follower",
            preserveNullAndEmptyArrays: true,
          },
        },
        {
          $lookup: {
            from: "users",
            localField: "followingId",
            foreignField: "_id",
            as: "following",
          },
        },
        {
          $unwind: {
            path: "$following",
            preserveNullAndEmptyArrays: true,
          },
        },
        {
          $project: {
            "follower.password": 0,
            "following.password": 0,
          },
        },
      ])
      .toArray();
  }

  static async findByPair(followerId, followingId) {
    const followerObjectId = toObjectId(followerId, "followerId");
    const followingObjectId = toObjectId(followingId, "followingId");

    return this.collection().findOne({
      followerId: followerObjectId,
      followingId: followingObjectId,
    });
  }

  static async create(followerId, followingId) {
    const followerObjectId = toObjectId(followerId, "followerId");
    const followingObjectId = toObjectId(followingId, "followingId");

    const now = new Date().toISOString();
    const payload = {
      followerId: followerObjectId,
      followingId: followingObjectId,
      createdAt: now,
      updatedAt: now,
    };

    const result = await this.collection().insertOne(payload);

    return {
      insertedId: result.insertedId,
      ...payload,
    };
  }
}

module.exports = Follow;
