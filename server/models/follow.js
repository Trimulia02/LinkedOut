const { dataBase } = require("../config/mongo");

class Follow {
  static collection() {
    return dataBase.collection("follow");
  }
}
module.exports = Follow;