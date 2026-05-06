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
  getPostById(id: ID!): Posts
}
type Mutation {
    createdPost(content:String, tags:[String], imgUrl:String, authorId: ID): Posts
}
`;

function normalizePost(doc) {
  if (!doc) return null;
  const { _id, insertedId, ...rest } = doc;

  const id = insertedId || _id;
  return {
    id: id ? String(id) : null,
    ...rest,
    authorId: rest.authorId ? String(rest.authorId) : null,
    comments: Array.isArray(rest.comments) ? rest.comments : [],
    likes: Array.isArray(rest.likes) ? rest.likes : [],
  };
}

const resolvers = {
  Query: {
    getPosts: async () => {
      const posts = await Posts.getPosts();
      return posts.map(normalizePost);
    },
    getPostById: async (_, { id }) => {
      if (!id) {
        throw new Error("Post id must be filled");
      }
      const post = await Posts.getPostById(id);
      if (!post) {
        throw new Error("Post not found");
      }
      return normalizePost(post);
    },
  },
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
