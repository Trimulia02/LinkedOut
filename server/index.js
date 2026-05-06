const { ApolloServer } = require("@apollo/server");
const { startStandaloneServer } = require("@apollo/server/standalone");
const dotenv = require("dotenv");
dotenv.config();
const { client } = require("./config/mongo");
const { userTypeDefs, userResolvers } = require("./schemas/userSchema");
const { postTypeDefs, postResolvers } = require("./schemas/postSchema");
const { followTypeDefs, followResolvers } = require("./schemas/followSchema");
const authorization = require("./middleware/auth");

const server = new ApolloServer({
  typeDefs: [userTypeDefs, postTypeDefs, followTypeDefs],
  resolvers: [userResolvers, postResolvers, followResolvers],
});

async function startServer() {
  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
    context: async ({ req }) => {
      const authHeader = req.headers.authorization;
      if (!authHeader) return { auth: null };
      return {
        auth: await authorization(req),
      };
    },
  });
  console.log(`Server ready at ${url}`);
}

startServer();
