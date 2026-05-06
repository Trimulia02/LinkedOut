const { dataBase } = require("../config/mongo");
const { ObjectId } = require("mongodb");

class Follow {
  static collection() {
    return dataBase.collection("follow");
  }

  static async findByFollowerAndFollowing(followerId, followingId) {
    const followerObjectId =
      typeof followerId === "string" ? new ObjectId(followerId) : followerId;
    const followingObjectId =
      typeof followingId === "string" ? new ObjectId(followingId) : followingId;

    return await this.collection().findOne({
      followerId: followerObjectId,
      followingId: followingObjectId,
    });
  }

  static async createFollow(followerId, followingId) {
    const followerObjectId =
      typeof followerId === "string" ? new ObjectId(followerId) : followerId;
    const followingObjectId =
      typeof followingId === "string" ? new ObjectId(followingId) : followingId;

    const now = new Date().toISOString();
    const payload = {
      followerId: followerObjectId,
      followingId: followingObjectId,
      createdAt: now,
      updatedAt: now,
    };

    const result = await this.collection().insertOne(payload);
    return { insertedId: result.insertedId, ...payload };
  }
}
module.exports = Follow;
