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
    getUsersByName(name:String): [Users]
}

type Mutation {
    register(name:String, username:String, email:String, password:String): Users
    login(username:String, password:String): LoginResponse
}
`;
const resolvers = {
  Mutation: {
    register: async (_, args) => {
      if (!args.name || !args.email || !args.username || !args.password) {
        throw new Error("All field must be filled");
      }
      const result = await Users.createdUser(args);
      return {
        id: result.insertedId,
        ...args,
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
      return {token,message: "Login successful"};
    },
  },
};

module.exports = { userTypeDefs: typeDefs, userResolvers: resolvers };
