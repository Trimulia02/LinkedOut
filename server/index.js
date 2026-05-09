const { ApolloServer } = require("@apollo/server");
const { startStandaloneServer } = require("@apollo/server/standalone");
const dotenv = require("dotenv");
dotenv.config();
const { client } = require("./config/mongo");
const { userTypeDefs, userResolvers } = require("./schemas/userSchema");
const { postTypeDefs, postResolvers } = require("./schemas/postSchema");
const { followTypeDefs, followResolvers } = require("./schemas/followSchema");
const authorization = require("./middleware/auth");
const port = process.env.PORT || 4000;

const server = new ApolloServer({
  typeDefs: [userTypeDefs, postTypeDefs, followTypeDefs],
  resolvers: [userResolvers, postResolvers, followResolvers],
  introspection: true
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
    await client.connect();
    const { url } = await startStandaloneServer(server, {
      listen: { port },
      context: buildContext,
    });
    console.log(`Server ready at ${url}`);
}

startServer();
