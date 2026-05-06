const Posts = require("../models/posts");
const Users = require("../models/users");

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

function formatPost(doc) {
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

function formatUser(user) {
  if (!user) return null;
  const { _id, password, ...rest } = user;
  return { id: _id ? String(_id) : null, ...rest };
}

const resolvers = {
  Posts: {
    author: async (parent) => {
      if (!parent?.authorId) return null;
      const user = await Users.userFindById(parent.authorId);
      return formatUser(user);
    },
  },
  Comments: {
    user: async (parent) => {
      const username = parent?.username;
      if (!username) return null;
      const user = await Users.userFindByUsername(username);
      return formatUser(user);
    },
  },
  Query: {
    getPosts: async () => {
      const posts = await Posts.getPosts();
      return posts.map(formatPost);
    },
    getPostById: async (_, { id }) => {
      if (!id) {
        throw new Error("Post id must be filled");
      }
      const post = await Posts.getPostById(id);
      if (!post) {
        throw new Error("Post not found");
      }
      return formatPost(post);
    },
  },
  Mutation: {
    createdPost: async (_, args, context) => {
      if (!context?.auth?._id) {
        throw new Error("please login first");
      }
      if (!args.content) {
        throw new Error("Content must be filled");
      }

      const created = await Posts.createdPost({
        content: args.content,
        tags: args.tags,
        imgUrl: args.imgUrl,
        authorId: context.auth._id,
      });
      return formatPost(created);
    },
    commentPost: async (_, { postId, content }, context) => {
      if (!context?.auth?.username) {
        throw new Error("please login first");
      }
      if (!postId || !content) {
        throw new Error("PostId and content must be filled");
      }

      const updated = await Posts.addComment(postId, {
        content,
        username: context.auth.username,
      });

      if (!updated) {
        throw new Error("Post not found");
      }

      return formatPost(updated);
    },
    likePost: async (_, { postId }, context) => {
      if (!context?.auth?.username) {
        throw new Error("please login first");
      }
      if (!postId) {
        throw new Error("PostId must be filled");
      }

      const updated = await Posts.addLike(postId, context.auth.username);
      if (!updated) {
        throw new Error("Post not found");
      }

      return formatPost(updated);
    },
  },
};

module.exports = { postTypeDefs: typeDefs, postResolvers: resolvers };
