const Follow = require("../models/follow");

const typeDefs = `#graphql
type Follow {
    id: ID
    followerId: ID
    followingId: ID
    createdAt: String
    updatedAt: String
}
type Query {
    getFollow: [Follow]
}
type Mutation {
    createdFollow(followerId: ID, followingId: ID): Follow
}
`;
const resolvers = {
  Mutation: {
    createdFollow: async (_, args) => {
      if (!args.followerId || !args.followingId) {
        throw new Error("All field must be filled");
      }
      const result = await Follow.collection().insertOne(args);
      return {
        id: result.insertedId,
        ...args,
      };
    },
  },
};

module.exports = { followTypeDefs: typeDefs, followResolvers: resolvers };
