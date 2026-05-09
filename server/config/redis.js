const Redis = require("ioredis");

const redisUrl = process.env.REDIS_URI || process.env["REDIS_URI "];
let redis = null;

if (redisUrl) {
  redis = new Redis(redisUrl, {
    enableOfflineQueue: false,
    lazyConnect: true,
    maxRetriesPerRequest: 1,
  });

  redis.on("error", (error) => {
    console.warn("Redis unavailable:", error.message);
  });
}

module.exports = redis;
