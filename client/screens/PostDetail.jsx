import { useMemo, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useRoute } from "@react-navigation/native";
import LinkedOutBrand from "../components/LinkedOutBrand";
import { demoAccounts, demoPosts } from "../data/dummyData";

const getTimeLabel = (timestamp) => {
  if (!timestamp) {
    return "";
  }

  const createdAt = new Date(timestamp).getTime();
  if (Number.isNaN(createdAt)) {
    return "";
  }

  const diffMinutes = Math.max(0, Math.floor((Date.now() - createdAt) / 60000));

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

  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d`;
};

export default function PostDetail() {
  const navigation = useNavigation();
  const route = useRoute();
  const { postId } = route.params || {};

  const post = useMemo(
    () => demoPosts.find((item) => item.id === postId) || demoPosts[0],
    [postId],
  );

  const author = demoAccounts.find((account) => account.id === post.authorId);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState(post.comments || []);

  const handleAddComment = () => {
    if (!commentText.trim()) {
      return;
    }

    const newComment = {
      content: commentText.trim(),
      username: "you",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setComments((prev) => [newComment, ...prev]);
    setCommentText("");
  };

  const likeUsers = (post.likes || []).map((like) => like.username);

  return (
    <SafeAreaView edges={["top", "left", "right"]} style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.keyboardWrapper}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <LinkedOutBrand compact />
            <Pressable onPress={() => navigation.goBack()}>
              <Text style={styles.backText}>Back</Text>
            </Pressable>
          </View>

          <View style={styles.card}>
            <View style={styles.postHeader}>
              <View
                style={[
                  styles.avatar,
                  { backgroundColor: author?.accent || "#0A66C2" },
                ]}
              >
                <Text style={styles.avatarText}>
                  {author?.initials || "LO"}
                </Text>
              </View>
              <View style={styles.postMeta}>
                <Text style={styles.postAuthor}>
                  {author?.name || "LinkedOut"}
                </Text>
                <Text style={styles.postRole}>
                  @{author?.username || "linkedout"}
                </Text>
                <Text style={styles.postTime}>
                  {getTimeLabel(post.createdAt)}
                </Text>
              </View>
            </View>

            <Text style={styles.postContent}>{post.content}</Text>

            <View style={styles.tagRow}>
              {(post.tags || []).map((tag) => (
                <View key={tag} style={styles.tagChip}>
                  <Text style={styles.tagText}>#{tag}</Text>
                </View>
              ))}
            </View>

            <View style={styles.postStats}>
              <Text style={styles.postStatsText}>
                {(post.likes || []).length} likes
              </Text>
              <Text style={styles.postStatsText}>
                {comments.length} comments
              </Text>
            </View>
          </View>

          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Likes</Text>
            {likeUsers.length ? (
              <Text style={styles.sectionBody}>{likeUsers.join(", ")}</Text>
            ) : (
              <Text style={styles.sectionBodyMuted}>No likes yet.</Text>
            )}
          </View>

          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Comments</Text>
            <View style={styles.commentForm}>
              <TextInput
                multiline
                onChangeText={setCommentText}
                placeholder="Write a comment"
                placeholderTextColor="#94A3B8"
                style={[styles.input, styles.inputMultiline]}
                value={commentText}
              />
              <Pressable
                onPress={handleAddComment}
                style={({ pressed }) => [
                  styles.commentButton,
                  pressed ? styles.commentButtonPressed : null,
                ]}
              >
                <Text style={styles.commentButtonText}>Post comment</Text>
              </Pressable>
            </View>

            {comments.map((comment, index) => {
              const user = demoAccounts.find(
                (account) => account.username === comment.username,
              );
              return (
                <View
                  key={`${comment.username}-${index}`}
                  style={styles.commentItem}
                >
                  <View
                    style={[
                      styles.commentAvatar,
                      { backgroundColor: user?.accent || "#CBD5E1" },
                    ]}
                  >
                    <Text style={styles.commentAvatarText}>
                      {user?.initials || "?"}
                    </Text>
                  </View>
                  <View style={styles.commentBody}>
                    <Text style={styles.commentAuthor}>
                      @{comment.username}
                    </Text>
                    <Text style={styles.commentContent}>{comment.content}</Text>
                    <Text style={styles.commentTime}>
                      {getTimeLabel(comment.createdAt)}
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#EEF3F8",
    flex: 1,
  },
  keyboardWrapper: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 32,
    paddingHorizontal: 18,
    paddingTop: 12,
  },
  header: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  backText: {
    color: "#0A66C2",
    fontSize: 13,
    fontWeight: "700",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderColor: "#D8E4F0",
    borderRadius: 24,
    borderWidth: 1,
    padding: 18,
  },
  postHeader: {
    alignItems: "center",
    flexDirection: "row",
  },
  avatar: {
    alignItems: "center",
    borderRadius: 22,
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  postMeta: {
    flex: 1,
    marginLeft: 12,
  },
  postAuthor: {
    color: "#0F172A",
    fontSize: 15,
    fontWeight: "800",
  },
  postRole: {
    color: "#475569",
    fontSize: 13,
    marginTop: 2,
  },
  postTime: {
    color: "#94A3B8",
    fontSize: 12,
    marginTop: 3,
  },
  postContent: {
    color: "#334155",
    fontSize: 14,
    lineHeight: 22,
    marginTop: 16,
  },
  tagRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 12,
  },
  tagChip: {
    backgroundColor: "#E7F3FF",
    borderRadius: 999,
    marginRight: 8,
    marginTop: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  tagText: {
    color: "#0A66C2",
    fontSize: 11,
    fontWeight: "700",
  },
  postStats: {
    borderTopColor: "#E2E8F0",
    borderTopWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 18,
    paddingTop: 12,
  },
  postStatsText: {
    color: "#64748B",
    fontSize: 12,
  },
  sectionCard: {
    backgroundColor: "#FFFFFF",
    borderColor: "#D8E4F0",
    borderRadius: 22,
    borderWidth: 1,
    marginTop: 16,
    padding: 16,
  },
  sectionTitle: {
    color: "#0F172A",
    fontSize: 16,
    fontWeight: "800",
  },
  sectionBody: {
    color: "#334155",
    fontSize: 13,
    marginTop: 8,
  },
  sectionBodyMuted: {
    color: "#94A3B8",
    fontSize: 13,
    marginTop: 8,
  },
  commentForm: {
    marginTop: 12,
  },
  input: {
    backgroundColor: "#F8FAFC",
    borderColor: "#E2E8F0",
    borderRadius: 14,
    borderWidth: 1,
    color: "#0F172A",
    fontSize: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  inputMultiline: {
    minHeight: 110,
    textAlignVertical: "top",
  },
  commentButton: {
    alignItems: "center",
    backgroundColor: "#0A66C2",
    borderRadius: 999,
    marginTop: 12,
    paddingVertical: 12,
  },
  commentButtonPressed: {
    opacity: 0.9,
  },
  commentButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
  },
  commentItem: {
    flexDirection: "row",
    marginTop: 14,
  },
  commentAvatar: {
    alignItems: "center",
    borderRadius: 16,
    height: 32,
    justifyContent: "center",
    width: 32,
  },
  commentAvatarText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
  },
  commentBody: {
    flex: 1,
    marginLeft: 10,
  },
  commentAuthor: {
    color: "#0F172A",
    fontSize: 13,
    fontWeight: "700",
  },
  commentContent: {
    color: "#334155",
    fontSize: 13,
    lineHeight: 20,
    marginTop: 4,
  },
  commentTime: {
    color: "#94A3B8",
    fontSize: 11,
    marginTop: 4,
  },
});
