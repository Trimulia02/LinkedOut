const { dataBase } = require("../config/mongo");

class Follow {
  static colection() {
    return dataBase.collection("follow");
  }
}
module.exports = Follow;