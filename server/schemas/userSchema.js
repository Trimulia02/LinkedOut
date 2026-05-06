const Users = require("../models/users");
const Follow = require("../models/follow");
const { ObjectId } = require("mongodb");
const { comparePassword } = require("../helpers/bcrypt");
const { generateToken } = require("../helpers/jwt");

const typeDefs = `#graphql
type Users {
  id: ID
  name: String
  username: String
  email: String
}
type UserProfile {
  id: ID
  name: String
  username: String
  email: String
  followers: [Users]
  followings: [Users]
}
type LoginResponse {
    token: String
    message: String
}
type Query {
  getUserByUsername(username: String!): Users
  searchUsers(keyword: String!): [Users]
  getUserById(id: ID!): UserProfile
  login(username:String, password:String): LoginResponse
}

type Mutation {
    register(name:String, username:String, email:String, password:String): Users
}
`;

function formatUser(user) {
  if (!user) return null;
  const { _id, password, ...rest } = user;
  return { id: _id ? String(_id) : null, ...rest };
}

async function getUsersByIds(ids) {
  if (!Array.isArray(ids) || ids.length === 0) return [];
  const objectIds = ids
    .filter(Boolean)
    .map((v) => {
      try {
        return typeof v === "string" ? new ObjectId(v) : v;
      } catch (err) {
        return null;
      }
    })
    .filter(Boolean);
  const users = await Users.collection()
    .find({ _id: { $in: objectIds } })
    .toArray();
  return users.map(formatUser);
}

const resolvers = {
  Query: {
    getUserByUsername: async (_, { username }) => {
      if (!username) {
        throw new Error("Username must be filled");
      }
      const user = await Users.userFindByUsername(username);
      if (!user) {
        throw new Error("User not found");
      }
      return formatUser(user);
    },
    searchUsers: async (_, { keyword }) => {
      const users = await Users.searchByKeyword(keyword);
      return users.map(formatUser);
    },
    getUserById: async (_, { id }) => {
      if (!id) {
        throw new Error("User id must be filled");
      }
      const user = await Users.userFindById(id);
      if (!user) {
        throw new Error("User not found");
      }

      const userId = user._id;
      const followersDocs = await Follow.collection()
        .find({ followingId: userId })
        .toArray();
      const followingsDocs = await Follow.collection()
        .find({ followerId: userId })
        .toArray();

      const followerIds = [...new Set(followersDocs.map((d) => d.followerId))];
      const followingIds = [
        ...new Set(followingsDocs.map((d) => d.followingId)),
      ];

      const [followers, followings] = await Promise.all([
        getUsersByIds(followerIds),
        getUsersByIds(followingIds),
      ]);

      return {
        ...formatUser(user),
        followers,
        followings,
      };
    },
    login: async (_, args) => {
      if (!args.username || !args.password) {
        throw new Error("All field must be filled");
      }
      const user = await Users.userFindByUsername(args.username);
      if (!user) {
        throw new Error("Invalid username or password");
      }
      const isMatch = await comparePassword(args.password, user.password);
      if (!isMatch) {
        throw new Error("Invalid username or password");
      }
      const token = await generateToken({
        id: user._id,
        username: user.username,
      });
      return { token, message: "Login successful" };
    },
  },
  Mutation: {
    register: async (_, args) => {
      if (!args.name || !args.email || !args.username || !args.password) {
        throw new Error("All field must be filled");
      }
      const result = await Users.createdUser(args);
      return {
        id: result.insertedId,
        name: args.name,
        username: args.username,
        email: args.email,
      };
    },
  },
};

module.exports = { userTypeDefs: typeDefs, userResolvers: resolvers };
