const Follow = require("../models/follow");
const Users = require("../models/users");
const { ObjectId } = require("mongodb");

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

function formatUser(user) {
  if (!user) {
    return null;
  }

  return {
    id: user.id
      ? String(user.id)
      : user._id
        ? String(user._id)
        : user.insertedId
          ? String(user.insertedId)
          : null,
    name: user.name,
    username: user.username,
    email: user.email,
  };
}

function formatFollow(follow) {
  if (!follow) {
    return null;
  }

  return {
    id: follow._id ? String(follow._id) : String(follow.insertedId),
    followerId: follow.followerId ? String(follow.followerId) : null,
    followingId: follow.followingId ? String(follow.followingId) : null,
    follower: formatUser(follow.follower),
    following: formatUser(follow.following),
    createdAt: follow.createdAt,
    updatedAt: follow.updatedAt,
  };
}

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
      if (!context?.auth?._id) {
        throw new Error("please login first");
      }

      if (!followingId) {
        throw new Error("FollowingId must be filled");
      }

      const followerId = context.auth._id;
      const followingObjectId = new ObjectId(String(followingId));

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
