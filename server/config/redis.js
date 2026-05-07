const Redis = require("ioredis");

const redisUrl = process.env.REDIS_URI;
const redis = new Redis(redisUrl)


module.exports = redis;
