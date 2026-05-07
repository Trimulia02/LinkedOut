const { dataBase } = require("../config/mongo");
const { ObjectId } = require("mongodb");

function unwrapDocument(result) {
  return result?.value ?? result ?? null;
}

class Posts {
  static collection() {
    return dataBase.collection("posts");
  }

  static async create(post) {
    if (!post?.content) {
      throw new Error("Content must be filled");
    }

    if (!post?.authorId) {
      throw new Error("AuthorId must be filled");
    }

    const now = new Date().toISOString();
    const payload = {
      content: post.content.trim(),
      tags: Array.isArray(post.tags)
        ? post.tags.map((tag) => String(tag).trim()).filter(Boolean)
        : [],
      imgUrl: post.imgUrl ? String(post.imgUrl).trim() : null,
      authorId: new ObjectId(String(post.authorId)),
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
    const [post] = await this.collection()
      .aggregate([
        { $match: { _id: new ObjectId(String(id)) } },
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
    if (!comment?.content) {
      throw new Error("Comment content must be filled");
    }

    if (!comment?.username) {
      throw new Error("Username must be filled");
    }

    const now = new Date().toISOString();
    const payload = {
      content: comment.content.trim(),
      username: comment.username.trim(),
      createdAt: now,
      updatedAt: now,
    };

    return unwrapDocument(
      await this.collection().findOneAndUpdate(
        { _id: new ObjectId(String(postId)) },
        {
          $push: { comments: payload },
          $set: { updatedAt: now },
        },
        { returnDocument: "after" },
      ),
    );
  }

  static async addLike(postId, username) {
    if (!username) {
      throw new Error("Username must be filled");
    }

    const normalizedUsername = username.trim();

    const now = new Date().toISOString();
    const payload = {
      username: normalizedUsername,
      createdAt: now,
      updatedAt: now,
    };

    const updatedPost = unwrapDocument(
      await this.collection().findOneAndUpdate(
        {
          _id: new ObjectId(String(postId)),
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
      { _id: new ObjectId(String(postId)) },
      { projection: { _id: 1 } },
    );

    if (!post) {
      return null;
    }
    throw new Error("Already liked");
  }
}

module.exports = Posts;
