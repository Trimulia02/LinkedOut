import { useContext, useRef, useState } from "react";
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { gql } from "@apollo/client";
import { useMutation, useQuery } from "@apollo/client/react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useRoute } from "@react-navigation/native";
import { AuthContext } from "../contexts/authContext";
import { COLORS } from "../constants/theme";
import AppAvatar from "../components/AppAvatar";
import PostCard from "../components/PostCard";

const GET_POST_BY_ID = gql`
  query GetPostById($id: ID!) {
    getPostById(id: $id) {
      id
      content
      tags
      imgUrl
      authorId
      author {
        id
        name
        username
        email
      }
      comments {
        content
        username
        user {
          id
          name
          username
          email
        }
        createdAt
        updatedAt
      }
      likes {
        username
        createdAt
        updatedAt
      }
      createdAt
      updatedAt
    }
  }
`;

const COMMENT_POST = gql`
  mutation CommentPost($postId: ID!, $content: String!) {
    commentPost(postId: $postId, content: $content) {
      id
    }
  }
`;

const LIKE_POST = gql`
  mutation LikePost($postId: ID!) {
    likePost(postId: $postId) {
      id
      likes {
        username
        createdAt
        updatedAt
      }
    }
  }
`;

function getTimeLabel(timestamp) {
  if (!timestamp) {
    return "";
  }

  const time = new Date(timestamp).getTime();
  const diffMinutes = Math.floor((Date.now() - time) / 60000);

  if (diffMinutes < 1) {
    return "now";
  }

  if (diffMinutes < 60) {
    return `${diffMinutes}m`;
  }

  const diffHours = Math.floor(diffMinutes / 60);

  if (diffHours < 24) {
    return `${diffHours}h`;
  }

  return `${Math.floor(diffHours / 24)}d`;
}

export default function PostDetail() {
  const navigation = useNavigation();
  const route = useRoute();
  const { activeUser } = useContext(AuthContext);
  const [comment, setComment] = useState("");
  const commentInputRef = useRef(null);
  const postId = route.params?.postId;
  const { loading, error, data, refetch } = useQuery(GET_POST_BY_ID, {
    variables: {
      id: postId,
    },
  });
  const [commentPost, { loading: loadingComment }] = useMutation(COMMENT_POST, {
    refetchQueries: ["GetPosts"],
  });
  const [likePost, { loading: loadingLike }] = useMutation(LIKE_POST, {
    refetchQueries: ["GetPosts"],
  });

  const post = data?.getPostById;
  const comments = post?.comments || [];
  const likes = post?.likes || [];

  const handleAddComment = async () => {
    if (!comment.trim()) {
      Alert.alert("Comment is required");
      return;
    }

    try {
      await commentPost({
        variables: {
          postId: post.id,
          content: comment.trim(),
        },
      });

      setComment("");
      await refetch();
    } catch (error) {
      Alert.alert("Comment failed", error.message);
    }
  };

  const handleLike = async () => {
    try {
      await likePost({
        variables: {
          postId: post.id,
        },
      });
      await refetch();
    } catch (error) {
      Alert.alert("Like failed", error.message);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <ActivityIndicator color={COLORS.brand} size="large" />
        <Text style={styles.centerText}>Loading post...</Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <Text style={styles.errorText}>{error.message}</Text>
      </SafeAreaView>
    );
  }

  if (!post) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <Text style={styles.errorText}>Post not found</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.contentContainer}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>

        <PostCard
          author={post.author}
          commentsCount={comments.length}
          likedByViewer={likes.some(
            (like) => like.username === activeUser?.username,
          )}
          likeDisabled={loadingLike}
          onCommentPress={() => commentInputRef.current?.focus()}
          onLikePress={handleLike}
          onProfilePress={() =>
            navigation.navigate("ProfileDetail", {
              userId: post.author?.id || post.authorId,
            })
          }
          post={post}
        />

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            {likes.length > 0 ? `${likes.length} Like${likes.length > 1 ? "s" : ""}` : "Likes"}
          </Text>
          {likes.length ? (
            <View style={styles.likeChipRow}>
              {likes.map((like, index) => (
                <View key={`${like.username}-${index}`} style={styles.likeChip}>
                  <Text style={styles.likeChipText}>@{like.username}</Text>
                </View>
              ))}
            </View>
          ) : (
            <Text style={styles.bodyText}>No likes yet</Text>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Add Comment</Text>
          <TextInput
            ref={commentInputRef}
            multiline
            onChangeText={setComment}
            placeholder="Write a comment"
            placeholderTextColor="#94A3B8"
            style={styles.input}
            value={comment}
          />
          <Pressable
            disabled={loadingComment}
            onPress={handleAddComment}
            style={[styles.commentButton, loadingComment ? styles.commentButtonDisabled : null]}
          >
            <Text style={styles.commentButtonText}>
              {loadingComment ? "Posting comment..." : "Post comment"}
            </Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Comments</Text>
          {comments.length ? (
            comments.map((item, index) => {
              const user = item.user || {
                name: item.username,
                username: item.username,
              };

              return (
                <View key={`${item.username}-${item.createdAt}-${index}`} style={styles.commentRow}>
                  <AppAvatar size={38} user={user} />
                  <View style={{ flex: 1, marginLeft: 10 }}>
                    <Text style={styles.commentName}>
                      {user.name || item.username}
                    </Text>
                    <Text style={styles.commentTime}>
                      @{item.username} · {getTimeLabel(item.createdAt)}
                    </Text>
                    <Text style={styles.commentContent}>{item.content}</Text>
                  </View>
                </View>
              );
            })
          ) : (
            <Text style={styles.bodyText}>No comments yet</Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    flex: 1,
  },
  centerContainer: {
    alignItems: "center",
    backgroundColor: COLORS.background,
    flex: 1,
    justifyContent: "center",
    padding: 16,
  },
  centerText: {
    color: COLORS.textMuted,
    fontSize: 14,
    marginTop: 10,
  },
  errorText: {
    color: "#DC2626",
    fontSize: 14,
    textAlign: "center",
  },
  contentContainer: {
    padding: 10,
  },
  backButton: {
    marginBottom: 10,
  },
  backText: {
    color: COLORS.brand,
    fontSize: 14,
    fontWeight: "700",
  },
  card: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderRadius: 10,
    borderWidth: 1,
    marginTop: 10,
    padding: 16,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  bodyText: {
    color: COLORS.textMuted,
    fontSize: 14,
    lineHeight: 20,
  },
  input: {
    borderColor: COLORS.borderStrong,
    borderRadius: 10,
    borderWidth: 1,
    color: COLORS.text,
    minHeight: 100,
    padding: 12,
    textAlignVertical: "top",
  },
  commentButton: {
    alignItems: "center",
    backgroundColor: COLORS.brand,
    borderRadius: 20,
    marginTop: 12,
    paddingVertical: 12,
  },
  commentButtonDisabled: {
    opacity: 0.65,
  },
  commentButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "700",
  },
  likeChipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 4,
  },
  likeChip: {
    backgroundColor: COLORS.background,
    borderColor: COLORS.border,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 6,
    marginRight: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  likeChipText: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
  commentRow: {
    borderTopColor: COLORS.border,
    borderTopWidth: 1,
    flexDirection: "row",
    paddingVertical: 12,
  },
  commentName: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "700",
  },
  commentTime: {
    color: COLORS.textSoft,
    fontSize: 12,
    marginTop: 2,
  },
  commentContent: {
    color: COLORS.text,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 4,
  },
});
