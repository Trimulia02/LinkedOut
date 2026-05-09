import { useContext, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useRoute } from "@react-navigation/native";
import { AuthContext } from "../contexts/authContext";
import { COLORS } from "../constants/theme";
import AppAvatar from "../components/AppAvatar";
import PostCard from "../components/PostCard";
import { demoAccounts, demoPosts } from "../data/dummyData";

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

  const post =
    demoPosts.find((item) => item.id === route.params?.postId) || demoPosts[0];
  const author = demoAccounts.find((account) => account.id === post.authorId);
  const [comments, setComments] = useState(post.comments || []);
  const [comment, setComment] = useState("");

  const handleAddComment = () => {
    if (!comment.trim()) {
      Alert.alert("Comment is required");
      return;
    }

    const newComment = {
      content: comment,
      username: activeUser?.username || "you",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setComments([newComment, ...comments]);
    setComment("");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.contentContainer}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>Back</Text>
        </Pressable>

        <PostCard
          author={author}
          commentsCount={comments.length}
          onProfilePress={() =>
            navigation.navigate("ProfileDetail", { userId: post.authorId })
          }
          post={post}
        />

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Likes</Text>
          <Text style={styles.bodyText}>
            {post.likes.length
              ? post.likes.map((like) => like.username).join(", ")
              : "No likes yet"}
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Add Comment</Text>
          <TextInput
            multiline
            onChangeText={setComment}
            placeholder="Write a comment"
            placeholderTextColor="#94A3B8"
            style={styles.input}
            value={comment}
          />
          <Pressable onPress={handleAddComment} style={styles.commentButton}>
            <Text style={styles.commentButtonText}>Post comment</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Comments</Text>
          {comments.length ? (
            comments.map((item, index) => {
              const user = demoAccounts.find(
                (account) => account.username === item.username,
              );

              return (
                <View key={index} style={styles.commentRow}>
                  <AppAvatar size={38} user={user} />
                  <View style={{ flex: 1, marginLeft: 10 }}>
                    <Text style={styles.commentName}>
                      {user?.name || item.username}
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
  commentButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "700",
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
