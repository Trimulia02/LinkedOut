const { dataBase } = require("../config/mongo");
const { ObjectId } = require("mongodb");

class Posts {
  static collection() {
    return dataBase.collection("posts");
  }
  static async createdPost(post) {
    if (!post?.content) {
      throw new Error("Content must be filled");
    }
    if (!post?.authorId) {
      throw new Error("AuthorId must be filled");
    }

    let authorObjectId;
    try {
      authorObjectId =
        typeof post.authorId === "string"
          ? new ObjectId(post.authorId)
          : post.authorId;
    } catch (err) {
      throw new Error("Invalid authorId");
    }

    const now = new Date().toISOString();
    const payload = {
      content: post.content,
      tags: Array.isArray(post.tags) ? post.tags : [],
      imgUrl: post.imgUrl || null,
      authorId: authorObjectId,
      comments: Array.isArray(post.comments) ? post.comments : [],
      likes: Array.isArray(post.likes) ? post.likes : [],
      createdAt: post.createdAt || now,
      updatedAt: post.updatedAt || now,
    };

    const result = await this.collection().insertOne(payload);
    return { insertedId: result.insertedId, ...payload };
  }
  static async getPosts() {
    const posts = await this.collection().find().toArray();
    return posts;
  }

  static async getPostById(id) {
    let objectId;
    try {
      objectId = typeof id === "string" ? new ObjectId(id) : id;
    } catch (err) {
      throw new Error("Invalid post id");
    }
    const post = await this.collection().findOne({ _id: objectId });
    return post;
  }
}
module.exports = Posts;
