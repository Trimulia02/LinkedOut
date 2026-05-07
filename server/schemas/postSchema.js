const Posts = require("../models/posts");
const Users = require("../models/users");
const { requireAuth } = require("../utils/auth");
const { formatPost, formatUser } = require("../utils/formatters");
const { requireString } = require("../utils/validators");

const typeDefs = `#graphql
type Posts {
    id: ID
    content: String
    tags: [String]
    imgUrl: String
    authorId: ID
    author: Users
    comments: [Comments]
    likes: [Likes]
    createdAt: String
    updatedAt: String
}
type Comments {
    content: String
    username: String
    user: Users
    createdAt: String
    updatedAt: String
}
type Likes {
    username: String
    createdAt: String
    updatedAt: String
}
type Query {
    getPosts: [Posts]
    getPostById(id: ID!): Posts
}
type Mutation {
    createdPost(content:String, tags:[String], imgUrl:String): Posts
    commentPost(postId: ID!, content: String!): Posts
    likePost(postId: ID!): Posts
}
`;

const resolvers = {
  Posts: {
    author: async (parent) => {
      if (parent?.author) {
        return parent.author;
      }
      if (!parent?.authorId) {
        return null;
      }
      const user = await Users.findById(parent.authorId);
      return formatUser(user);
    },
  },
  Comments: {
    user: async (parent) => {
      if (parent?.user) {
        return parent.user;
      }
      const username = parent?.username;
      if (!username) {
        return null;
      }
      const user = await Users.findByUsername(username);
      return formatUser(user);
    },
  },
  Query: {
    getPosts: async () => {
      const posts = await Posts.findAll();
      return posts.map(formatPost);
    },
    getPostById: async (_, { id }) => {
      if (!id) {
        throw new Error("Post id must be filled");
      }
      const post = await Posts.findById(id);
      if (!post) {
        throw new Error("Post not found");
      }
      return formatPost(post);
    },
  },
  Mutation: {
    createdPost: async (_, args, context) => {
      const auth = requireAuth(context);
      const content = requireString(args.content, "Content must be filled");

      const created = await Posts.create({
        content,
        tags: args.tags,
        imgUrl: args.imgUrl,
        authorId: auth._id,
      });
      return formatPost(created);
    },

    commentPost: async (_, { postId, content }, context) => {
      const auth = requireAuth(context);
      if (!postId) {
        throw new Error("PostId must be filled");
      }
      const normalizedContent = requireString(
        content,
        "Content must be filled",
      );
      const updated = await Posts.addComment(postId, {
        content: normalizedContent,
        username: auth.username,
      });
      if (!updated) {
        throw new Error("Post not found");
      }
      return formatPost(updated);
    },

    likePost: async (_, { postId }, context) => {
      const auth = requireAuth(context);
      if (!postId) {
        throw new Error("PostId must be filled");
      }
      const updated = await Posts.addLike(postId, auth.username);
      if (!updated) {
        throw new Error("Post not found");
      }
      return formatPost(updated);
    },
  },
};

module.exports = { postTypeDefs: typeDefs, postResolvers: resolvers };
