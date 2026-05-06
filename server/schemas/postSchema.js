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

function normalizePost(doc) {
  if (!doc) return null;
  const { _id, insertedId, ...rest } = doc;
  return { id: insertedId || _id, ...rest };
}

const resolvers = {
  Mutation: {
    createdPost: async (_, args, context) => {
      const authorId = context?.auth?._id || args.authorId;
      if (!args.content || !authorId) {
        throw new Error("Content and authorId must be filled");
      }
      const created = await Posts.createdPost({ ...args, authorId });
      return normalizePost(created);
    },
  },
};

module.exports = { postTypeDefs: typeDefs, postResolvers: resolvers };
