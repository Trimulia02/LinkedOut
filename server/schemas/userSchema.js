const Users = require("../models/users");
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
    user: Users
}
type Query {
  getUserByUsername(username: String!): Users
  searchUsers(keyword: String!): [Users]
  getUserById(id: ID!): UserProfile
}

type Mutation {
    register(name:String, username:String, email:String, password:String): Users
    login(username:String, password:String): LoginResponse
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

const resolvers = {
  Query: {
    getUserByUsername: async (_, { username }) => {
      if (!username) {
        throw new Error("Username must be filled");
      }

      const user = await Users.findByUsername(username);

      if (!user) {
        throw new Error("User not found");
      }

      return formatUser(user);
    },
    searchUsers: async (_, { keyword }) => {
      const users = await Users.search(keyword);
      return users.map(formatUser);
    },
    getUserById: async (_, { id }) => {
      if (!id) {
        throw new Error("User id must be filled");
      }
      const user = await Users.findProfileById(id);
      if (!user) {
        throw new Error("User not found");
      }
      return {
        ...formatUser(user),
        followers: Array.isArray(user.followers)
          ? user.followers.map(formatUser)
          : [],
        followings: Array.isArray(user.followings)
          ? user.followings.map(formatUser)
          : [],
      };
    },
  },
  Mutation: {
    register: async (_, args) => {
      if (!args.name || !args.username || !args.email || !args.password) {
        throw new Error("All field must be filled");
      }

      const user = await Users.create(args);

      return formatUser(user);
    },
    login: async (_, args) => {
      if (!args.username || !args.password) {
        throw new Error("All field must be filled");
      }

      const user = await Users.findByUsername(args.username);

      if (!user) {
        throw new Error("Invalid username or password");
      }

      const isMatch = await comparePassword(args.password, user.password);

      if (!isMatch) {
        throw new Error("Invalid username or password");
      }

      const token = generateToken({
        id: user._id,
        username: user.username,
      });

      return {
        token,
        message: "Login successful",
        user: formatUser(user),
      };
    },
  },
};

module.exports = { userTypeDefs: typeDefs, userResolvers: resolvers };
