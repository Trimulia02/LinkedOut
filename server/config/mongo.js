const { MongoClient } = require("mongodb");

const uri = process.env.MONGO_URI;
const dbName = "medsos";

if (!uri) {
  throw new Error("MONGO_URI is not defined");
}

const client = new MongoClient(uri);
const dataBase = client.db(dbName);

module.exports = { client, dataBase };
