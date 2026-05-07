const Users = require("../models/users");
const { comparePassword } = require("../helpers/bcrypt");
const { generateToken } = require("../helpers/jwt");
const { formatUser } = require("../utils/formatters");
const { requireFields } = require("../utils/validators");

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

const resolvers = {
  Query: {
    getUserByUsername: async (_, { username }) => {
      const [normalizedUsername] = requireFields(
        [username],
        "Username must be filled",
      );
      const user = await Users.findByUsername(normalizedUsername);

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
    login: async (_, args) => {
      const [username, password] = requireFields([
        args.username,
        args.password,
      ]);
      const user = await Users.findByUsername(username);

      if (!user) {
        throw new Error("Invalid username or password");
      }

      const isMatch = await comparePassword(password, user.password);

      if (!isMatch) {
        throw new Error("Invalid username or password");
      }

      const token = generateToken({
        id: user._id,
        username: user.username,
      });

      return { token, message: "Login successful" };
    },
  },
  Mutation: {
    register: async (_, args) => {
      const [name, username, email, password] = requireFields([
        args.name,
        args.username,
        args.email,
        args.password,
      ]);
      const user = await Users.create({ name, username, email, password });

      return formatUser(user);
    },
  },
};

module.exports = { userTypeDefs: typeDefs, userResolvers: resolvers };
