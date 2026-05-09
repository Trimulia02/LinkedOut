const Posts = require("../models/posts");
const Users = require("../models/users");
const redis = require("../config/redis");

const POSTS_CACHE_KEY = "posts:all";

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

function formatUser(user) {
  if (!user) {
    return null;
  }

  return {
    id: user.id
      ? String(user.id)
      : user._id
        ? String(user._id)
        : user.insertedId
          ? String(user.insertedId)
          : null,
    name: user.name,
    username: user.username,
    email: user.email,
  };
}

function formatComment(comment) {
  if (!comment) {
    return null;
  }

  return {
    content: comment.content,
    username: comment.username,
    user: comment.user ? formatUser(comment.user) : null,
    createdAt: comment.createdAt,
    updatedAt: comment.updatedAt,
  };
}

function formatPost(post) {
  if (!post) {
    return null;
  }

  return {
    id: post._id ? String(post._id) : String(post.insertedId),
    content: post.content,
    tags: Array.isArray(post.tags) ? post.tags : [],
    imgUrl: post.imgUrl,
    authorId: post.authorId ? String(post.authorId) : null,
    author: post.author ? formatUser(post.author) : null,
    comments: Array.isArray(post.comments)
      ? post.comments.map(formatComment).filter(Boolean)
      : [],
    likes: Array.isArray(post.likes) ? post.likes : [],
    createdAt: post.createdAt,
    updatedAt: post.updatedAt,
  };
}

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
        return formatUser(parent.user);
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
      let cached = null;

      if (redis) {
        try {
          cached = await redis.get(POSTS_CACHE_KEY);
        } catch (error) {}
      }
      if (cached) {
        return JSON.parse(cached);
      }
      const posts = await Posts.findAll();
      const formatted = posts.map(formatPost);

      if (redis) {
        try {
          await redis.set(POSTS_CACHE_KEY, JSON.stringify(formatted));
        } catch (error) {}
      }

      return formatted;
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
      if (!context?.auth?._id) {
        throw new Error("please login first");
      }

      if (!args.content) {
        throw new Error("Content must be filled");
      }

      const created = await Posts.create({
        content: args.content,
        tags: args.tags,
        imgUrl: args.imgUrl,
        authorId: context.auth._id,
      });

      if (redis) {
        try {
          await redis.del(POSTS_CACHE_KEY);
        } catch (error) {}
      }

      return formatPost(created);
    },

    commentPost: async (_, { postId, content }, context) => {
      if (!context?.auth?.username) {
        throw new Error("please login first");
      }

      if (!postId) {
        throw new Error("PostId must be filled");
      }

      if (!content) {
        throw new Error("Content must be filled");
      }

      const updated = await Posts.addComment(postId, {
        content,
        username: context.auth.username,
      });

      if (!updated) {
        throw new Error("Post not found");
      }

      if (redis) {
        try {
          await redis.del(POSTS_CACHE_KEY);
        } catch (error) {}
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

      if (redis) {
        try {
          await redis.del(POSTS_CACHE_KEY);
        } catch (error) {}
      }

      return formatPost(updated);
    },
  },
};

module.exports = { postTypeDefs: typeDefs, postResolvers: resolvers };
