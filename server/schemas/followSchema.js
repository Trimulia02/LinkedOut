const Follow = require("../models/follow");
const Users = require("../models/users");
const { ObjectId } = require("mongodb");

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
    followUser(followingId: ID!): Follow
}
`;

function normalizeFollow(doc) {
  if (!doc) return null;
  const { _id, insertedId, ...rest } = doc;
  return { id: insertedId || _id, ...rest };
}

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
    followUser: async (_, { followingId }, context) => {
      if (!context?.auth?._id) {
        throw new Error("please login first");
      }
      if (!followingId) {
        throw new Error("FollowingId must be filled");
      }

      const followerId = context.auth._id;
      let followingObjectId;
      try {
        followingObjectId =
          typeof followingId === "string"
            ? new ObjectId(followingId)
            : followingId;
      } catch (err) {
        throw new Error("Invalid followingId");
      }

      if (String(followerId) === String(followingObjectId)) {
        throw new Error("Cannot follow yourself");
      }

      const targetUser = await Users.userFindById(followingObjectId);
      if (!targetUser) {
        throw new Error("User not found");
      }

      const existing = await Follow.findByFollowerAndFollowing(
        followerId,
        followingObjectId,
      );
      if (existing) {
        throw new Error("Already followed");
      }

      const created = await Follow.createFollow(followerId, followingObjectId);
      return normalizeFollow(created);
    },
  },
};

module.exports = { followTypeDefs: typeDefs, followResolvers: resolvers };
