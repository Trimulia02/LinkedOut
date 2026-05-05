const Posts = require("../models/posts");

const typeDefs = `#graphql
type Posts {
    id: ID
    content: String
    tags: [String]
    imgUrl: String
    authorId: ID
    comments: [Comments]
    likes: [likes]
    createdAt: String
    updatedAt: String
}
type Comments {
    content: String
    username: String
    createdAt: String
    updatedAt: String
},
type likes {
    username: String
    createdAt: String
    updatedAt: String
}
type Query {
    getPosts: [Posts]
}
type Mutation {
    createdPost(content:String, tags:[String], imgUrl:String, authorId: ID): Posts
}
`;
const resolvers = {
  Mutation: {
    createdPost: async (_, args) => {
      if (!args.content || !args.authorId) {
        throw new Error("Content and authorId must be filled");
      }
      const result = await Posts.createdPost(args);
      return {
        id: result.insertedId,
        ...args,
      };
    },
  },
};

module.exports = { postTypeDefs: typeDefs, postResolvers: resolvers };
