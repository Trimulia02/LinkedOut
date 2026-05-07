const Follow = require("../models/follow");
const Users = require("../models/users");
const { requireAuth } = require("../utils/auth");
const { formatFollow } = require("../utils/formatters");
const { toObjectId } = require("../utils/objectId");

const typeDefs = `#graphql
type Follow {
    id: ID
    followerId: ID
    followingId: ID
    follower: Users
    following: Users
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

const resolvers = {
  Query: {
    getFollow: async () => {
      const follows = await Follow.findAllWithUsers();
      return follows.map(formatFollow);
    },
  },
  Mutation: {
    createdFollow: async (_, { followingId }, context) => {
      return await resolvers.Mutation.followUser(_, { followingId }, context);
    },
    followUser: async (_, { followingId }, context) => {
      const auth = requireAuth(context);
      if (!followingId) {
        throw new Error("FollowingId must be filled");
      }
      const followerId = auth._id;
      const followingObjectId = toObjectId(followingId, "followingId");
      if (String(followerId) === String(followingObjectId)) {
        throw new Error("Cannot follow yourself");
      }
      const targetUser = await Users.findById(followingObjectId);
      if (!targetUser) {
        throw new Error("User not found");
      }
      const existing = await Follow.findByPair(
        followerId,
        followingObjectId,
      );
      if (existing) {
        throw new Error("Already followed");
      }
      const created = await Follow.create(followerId, followingObjectId);
      return formatFollow(created);
    },
  },
};

module.exports = { followTypeDefs: typeDefs, followResolvers: resolvers };
