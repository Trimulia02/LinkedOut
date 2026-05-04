const { MongoClient } = require("mongodb");

const uri =
  "mongodb+srv://trimulia002_db:s9nKfTWiwsvR1E0k@cluster0.zhoymmu.mongodb.net/";

const client = new MongoClient(uri);
const dataBase = client.db("medsos");

module.exports = { dataBase };
