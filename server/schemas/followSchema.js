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
    createdFollow(followingId: ID!): Follow
    followUser(followingId: ID!): Follow
}
`;

function formatFollow(doc) {
  if (!doc) return null;
  const { _id, insertedId, followerId, followingId, ...rest } = doc;
  return {
    id: insertedId || _id ? String(insertedId || _id) : null,
    followerId: followerId ? String(followerId) : null,
    followingId: followingId ? String(followingId) : null,
    ...rest,
  };
}

const resolvers = {
  Query: {
    getFollow: async () => {
      const follows = await Follow.collection().find().toArray();
      return follows.map(formatFollow);
    },
  },
  Mutation: {
    createdFollow: async (_, { followingId }, context) => {
      return await resolvers.Mutation.followUser(_, { followingId }, context);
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
      return formatFollow(created);
    },
  },
};

module.exports = { followTypeDefs: typeDefs, followResolvers: resolvers };
