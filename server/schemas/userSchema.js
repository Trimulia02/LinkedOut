const Users = require("../models/users");
const { comparePassword } = require("../helpers/bcrypt");
const { generateToken } = require("../helpers/jwt");

const typeDefs = `#graphql
type Users {
    id: ID
    name: String
    username:String
    email:String
},
type LoginResponse {
    token: String
    message: String
}
type Query {
  getUserByUsername(username: String!): Users
}

type Mutation {
    register(name:String, username:String, email:String, password:String): Users
    login(username:String, password:String): LoginResponse
}
`;

function normalizeUser(user) {
  if (!user) return null;
  const { _id, password, ...rest } = user;
  return { id: _id, ...rest };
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
      return normalizeUser(user);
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
      const token = generateToken({ id: user._id, username: user.username });
      return { token, message: "Login successful" };
    },
  },
};

module.exports = { userTypeDefs: typeDefs, userResolvers: resolvers };
