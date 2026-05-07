const { MongoClient } = require("mongodb");

const uri = process.env.MONGO_URI;
const dbName = "medsos";

const client = new MongoClient(uri);
const dataBase = client.db(dbName);

module.exports = { client, dataBase };
