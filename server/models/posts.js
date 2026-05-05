const { dataBase } = require("../config/mongo");

class Posts {
  static collection() {
    return dataBase.collection("posts");
  }
  static async createdPost(post) {
    const result = await this.collection().insertOne(post);
    return result;
  }
}
module.exports = Posts;