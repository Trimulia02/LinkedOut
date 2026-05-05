const { dataBase } = require("../config/mongo");

class Posts {
  static colection() {
    return dataBase.collection("posts");
  }
  static async createdPost(post) {
    const result = await this.colection().insertOne(post);
    return result;
  }
}
module.exports = Posts;