const { ApolloServer } = require("@apollo/server");
const { startStandaloneServer } = require("@apollo/server/standalone");
const dotenv = require("dotenv");
dotenv.config();
const { client } = require("./config/mongo");
const { userTypeDefs, userResolvers } = require("./schemas/userSchema");
const { postTypeDefs, postResolvers } = require("./schemas/postSchema");
const { followTypeDefs, followResolvers } = require("./schemas/followSchema");
const authorization = require("./middleware/auth");
const port = Number(process.env.PORT) || 4000;

const server = new ApolloServer({
  typeDefs: [userTypeDefs, postTypeDefs, followTypeDefs],
  resolvers: [userResolvers, postResolvers, followResolvers],
});

async function buildContext({ req }) {
  try {
    return {
      auth: await authorization(req),
    };
  } catch (error) {
    return { auth: null };
  }
}

async function startServer() {
  try {
    await client.connect();
    const { url } = await startStandaloneServer(server, {
      listen: { port },
      context: buildContext,
    });
    console.log(`Server ready at ${url}`);
    
  } catch (error) {
    console.error("Failed to start server", error);
    await client.close().catch(() => {});
    process.exit(1);
  }
}

async function shutdown(signal) {
  console.log(`${signal} received. Closing MongoDB connection...`);
  await client.close().catch(() => {});
  process.exit(0);
}

process.once("SIGINT", () => {
  void shutdown("SIGINT");
});

process.once("SIGTERM", () => {
  void shutdown("SIGTERM");
});

void startServer();
