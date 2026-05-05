const Users = require("../models/users");

const typeDefs = `#graphql
type Users {
    id: ID
    name: String
    username:String
    email:String
},
type Mutation {
    createdUser(name:String, username:String, email:String, password:String): Users
}
`;
const resolvers = {
  Mutation: {
    createdUser: async (_, args) => {
      if (!args.name || !args.email || !args.username || !args.password) {
        throw new Error("All field must be filled");
      }
      const result = await Users.createdUser(args);
      return {
        id: result.insertedId,
        ...args,
      };
    },
  },
};

module.exports = { userTypeDefs: typeDefs, userResolvers: resolvers };
