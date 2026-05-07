const { dataBase } = require("../config/mongo");
const { toObjectId } = require("../utils/objectId");
const {
  requireString,
  sanitizeString,
  sanitizeStringArray,
} = require("../utils/validators");

function unwrapDocument(result) {
  return result?.value ?? result ?? null;
}

class Posts {
  static collection() {
    return dataBase.collection("posts");
  }

  static async create(post) {
    const content = requireString(post?.content, "Content must be filled");
    const authorId = toObjectId(post?.authorId, "authorId");

    const now = new Date().toISOString();
    const payload = {
      content,
      tags: sanitizeStringArray(post?.tags),
      imgUrl: sanitizeString(post?.imgUrl) || null,
      authorId,
      comments: [],
      likes: [],
      createdAt: post.createdAt || now,
      updatedAt: post.updatedAt || now,
    };

    const result = await this.collection().insertOne(payload);

    return {
      insertedId: result.insertedId,
      ...payload,
    };
  }

  static async findAll() {
    return this.collection()
      .aggregate([
        { $sort: { createdAt: -1, _id: -1 } },
        {
          $lookup: {
            from: "users",
            localField: "authorId",
            foreignField: "_id",
            as: "author",
          },
        },
        {
          $unwind: {
            path: "$author",
            preserveNullAndEmptyArrays: true,
          },
        },
        {
          $project: {
            "author.password": 0,
          },
        },
      ])
      .toArray();
  }

  static async findById(id) {
    const objectId = toObjectId(id, "post id");

    const [post] = await this.collection()
      .aggregate([
        { $match: { _id: objectId } },
        {
          $lookup: {
            from: "users",
            localField: "authorId",
            foreignField: "_id",
            as: "author",
          },
        },
        {
          $unwind: {
            path: "$author",
            preserveNullAndEmptyArrays: true,
          },
        },
        {
          $lookup: {
            from: "users",
            let: {
              commentUsernames: {
                $map: {
                  input: { $ifNull: ["$comments", []] },
                  as: "c",
                  in: "$$c.username",
                },
              },
            },
            pipeline: [
              {
                $match: {
                  $expr: { $in: ["$username", "$$commentUsernames"] },
                },
              },
              { $project: { password: 0 } },
            ],
            as: "commentUsers",
          },
        },
        {
          $set: {
            comments: {
              $map: {
                input: { $ifNull: ["$comments", []] },
                as: "c",
                in: {
                  $mergeObjects: [
                    "$$c",
                    {
                      user: {
                        $first: {
                          $filter: {
                            input: "$commentUsers",
                            as: "u",
                            cond: { $eq: ["$$u.username", "$$c.username"] },
                          },
                        },
                      },
                    },
                  ],
                },
              },
            },
          },
        },
        {
          $project: {
            "author.password": 0,
            commentUsers: 0,
          },
        },
      ])
      .toArray();

    return post || null;
  }

  static async addComment(postId, comment) {
    const objectId = toObjectId(postId, "post id");
    const content = requireString(
      comment?.content,
      "Comment content must be filled",
    );
    const username = requireString(comment?.username, "Username must be filled");

    const now = new Date().toISOString();
    const payload = {
      content,
      username,
      createdAt: now,
      updatedAt: now,
    };

    return unwrapDocument(
      await this.collection().findOneAndUpdate(
        { _id: objectId },
        {
          $push: { comments: payload },
          $set: { updatedAt: now },
        },
        { returnDocument: "after" },
      ),
    );
  }

  static async addLike(postId, username) {
    const objectId = toObjectId(postId, "post id");
    const normalizedUsername = requireString(username, "Username must be filled");

    const now = new Date().toISOString();
    const payload = {
      username: normalizedUsername,
      createdAt: now,
      updatedAt: now,
    };

    const updatedPost = unwrapDocument(
      await this.collection().findOneAndUpdate(
        {
          _id: objectId,
          likes: {
            $not: {
              $elemMatch: { username: normalizedUsername },
            },
          },
        },
        {
          $push: { likes: payload },
          $set: { updatedAt: now },
        },
        { returnDocument: "after" },
      ),
    );

    if (updatedPost) {
      return updatedPost;
    }

    const post = await this.collection().findOne(
      { _id: objectId },
      { projection: { _id: 1 } },
    );

    if (!post) {
      return null;
    }

    throw new Error("Already liked");
  }
}

module.exports = Posts;
