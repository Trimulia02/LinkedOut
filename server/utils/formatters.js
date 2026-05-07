function toStringId(value) {
  return value ? String(value) : null;
}

function formatUser(user) {
  if (!user) {
    return null;
  }

  const { _id, insertedId, password, ...rest } = user;

  return {
    id: toStringId(insertedId || _id),
    ...rest,
  };
}

function formatComment(comment) {
  if (!comment) {
    return null;
  }

  const { user, ...rest } = comment;

  return {
    ...rest,
    user: formatUser(user),
  };
}

function formatPost(post) {
  if (!post) {
    return null;
  }

  const { _id, insertedId, authorId, author, comments, likes, ...rest } = post;

  return {
    id: toStringId(insertedId || _id),
    ...rest,
    authorId: toStringId(authorId),
    author: formatUser(author),
    comments: Array.isArray(comments) ? comments.map(formatComment) : [],
    likes: Array.isArray(likes) ? likes : [],
  };
}

function formatFollow(follow) {
  if (!follow) {
    return null;
  }

  const {
    _id,
    insertedId,
    followerId,
    followingId,
    follower,
    following,
    ...rest
  } = follow;

  return {
    id: toStringId(insertedId || _id),
    ...rest,
    followerId: toStringId(followerId),
    followingId: toStringId(followingId),
    follower: formatUser(follower),
    following: formatUser(following),
  };
}

module.exports = {
  formatComment,
  formatFollow,
  formatPost,
  formatUser,
};
