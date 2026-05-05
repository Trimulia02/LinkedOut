const { MongoClient } = require("mongodb");

const uri = process.env.MONGO_URI;

const client = new MongoClient(uri);
const dataBase = client.db("medsos");

module.exports = { client, dataBase };
