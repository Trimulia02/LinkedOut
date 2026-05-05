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
    getUsersByname(name:String): [Users]
}

type Mutation {
    register(name:String, username:String, email:String, password:String): Users
    login(email:String, password:String): LoginResponse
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
      if (!args.email || !args.password) {
        throw new Error("All field must be filled");
      }
      const user = await Users.collection().findOne({ email: args.email });
      if (!user) {
        throw new Error("Invalid email or password");
      }
      const isMatch = await comparePassword(args.password, user.password);
      if (!isMatch) {
        throw new Error("Invalid email or password");
      }
      const token = generateToken({ id: user._id, email: user.email });
      return {token,message: "Login successful"};
    },
    getUsersByname: async (_, args) => {
      const users = await Users.collection().find({ name: { $regex: args.name, $options: "i" } }).toArray();
      return users;
    }
  },
};

module.exports = { userTypeDefs: typeDefs, userResolvers: resolvers };
