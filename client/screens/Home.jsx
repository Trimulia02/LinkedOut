import { useContext } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import LinkedOutBrand from "../components/LinkedOutBrand";
import { AuthContext } from "../contexts/AuthContext";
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

function FeedCard({ post, onPress }) {
  const author = demoAccounts.find((account) => account.id === post.authorId);

  if (!author) {
    return null;
  }

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.postCard,
        pressed ? styles.postCardPressed : null,
      ]}
    >
      <View style={styles.postHeader}>
        <View style={[styles.postAvatar, { backgroundColor: author.accent }]}>
          <Text style={styles.postAvatarText}>{author.initials}</Text>
        </View>
        <View style={styles.postMeta}>
          <Text style={styles.postAuthor}>{author.name}</Text>
          <Text style={styles.postRole}>@{author.username}</Text>
          <Text style={styles.postTime}>{getTimeLabel(post.createdAt)}</Text>
        </View>
      </View>

      <Text style={styles.postContent}>{post.content}</Text>

      <View style={styles.postStats}>
        <Text style={styles.postStatsText}>{post.likes.length} likes</Text>
        <Text style={styles.postStatsText}>
          {post.comments.length} comments
        </Text>
      </View>

      <View style={styles.actionRow}>
        <Text style={styles.actionText}>Like</Text>
        <Text style={styles.actionText}>Comment</Text>
        <Text style={styles.actionText}>Repost</Text>
        <Text style={styles.actionText}>Send</Text>
      </View>
    </Pressable>
  );
}

export default function Home() {
  const { activeUser, signOut } = useContext(AuthContext);
  const navigation = useNavigation();

  return (
    <SafeAreaView edges={["top", "left", "right"]} style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <LinkedOutBrand compact />
          <Pressable
            onPress={() =>
              navigation.navigate("Profile", { userId: activeUser?.id })
            }
            style={({ pressed }) => [
              styles.viewerAvatar,
              { backgroundColor: activeUser?.accent || "#0A66C2" },
              pressed ? styles.viewerAvatarPressed : null,
            ]}
          >
            <Text style={styles.viewerAvatarText}>
              {activeUser?.initials || "LO"}
            </Text>
          </Pressable>
        </View>

        <View style={styles.welcomeCard}>
          <Text style={styles.previewLabel}>Preview Mode</Text>
          <Text style={styles.welcomeTitle}>
            Hello, {activeUser?.name || "LinkedOut Member"}
          </Text>
          <Text style={styles.welcomeSubtitle}>
            You are viewing a LinkedOut demo feed with two sample posts to make
            the experience feel more complete.
          </Text>
          <Pressable
            onPress={() => navigation.navigate("Search")}
            style={({ pressed }) => [
              styles.searchButton,
              pressed ? styles.searchButtonPressed : null,
            ]}
          >
            <Text style={styles.searchButtonText}>Search people</Text>
          </Pressable>
        </View>

        <View style={styles.composerCard}>
          <Text style={styles.composerPrompt}>
            Share your insight today,{" "}
            {activeUser?.name?.split(" ")[0] || "friend"}.
          </Text>
          <Pressable
            onPress={() => navigation.navigate("CreatedPost")}
            style={({ pressed }) => [
              styles.composerButton,
              pressed ? styles.composerButtonPressed : null,
            ]}
          >
            <Text style={styles.composerButtonText}>Create post</Text>
          </Pressable>
        </View>

        {demoPosts.map((post) => (
          <FeedCard
            key={post.id}
            post={post}
            onPress={() =>
              navigation.navigate("PostDetail", { postId: post.id })
            }
          />
        ))}

        <Pressable
          onPress={signOut}
          style={({ pressed }) => [
            styles.signOutButton,
            pressed ? styles.signOutButtonPressed : null,
          ]}
        >
          <Text style={styles.signOutText}>Exit preview</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#EEF3F8",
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
  viewerAvatar: {
    alignItems: "center",
    borderRadius: 18,
    height: 36,
    justifyContent: "center",
    width: 36,
  },
  viewerAvatarPressed: {
    opacity: 0.85,
  },
  viewerAvatarText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
  },
  welcomeCard: {
    backgroundColor: "#0A66C2",
    borderRadius: 28,
    padding: 22,
  },
  previewLabel: {
    color: "#BFDBFE",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  welcomeTitle: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "800",
    lineHeight: 32,
    marginTop: 10,
  },
  welcomeSubtitle: {
    color: "#E0F2FE",
    fontSize: 14,
    lineHeight: 22,
    marginTop: 10,
  },
  searchButton: {
    alignItems: "center",
    backgroundColor: "#E7F3FF",
    borderRadius: 999,
    marginTop: 16,
    paddingVertical: 10,
  },
  searchButtonPressed: {
    opacity: 0.9,
  },
  searchButtonText: {
    color: "#0A66C2",
    fontSize: 12,
    fontWeight: "800",
  },
  composerCard: {
    backgroundColor: "#FFFFFF",
    borderColor: "#D8E4F0",
    borderRadius: 24,
    borderWidth: 1,
    marginTop: 16,
    padding: 18,
  },
  composerPrompt: {
    color: "#334155",
    fontSize: 15,
    lineHeight: 22,
  },
  composerActions: {
    flexDirection: "row",
    marginTop: 16,
  },
  composerChip: {
    backgroundColor: "#E7F3FF",
    borderRadius: 999,
    marginRight: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  composerChipText: {
    color: "#0A66C2",
    fontSize: 12,
    fontWeight: "700",
  },
  composerButton: {
    alignItems: "center",
    backgroundColor: "#0A66C2",
    borderRadius: 999,
    marginTop: 16,
    paddingVertical: 12,
  },
  composerButtonPressed: {
    opacity: 0.9,
  },
  composerButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
  },
  postCard: {
    backgroundColor: "#FFFFFF",
    borderColor: "#D8E4F0",
    borderRadius: 24,
    borderWidth: 1,
    marginTop: 16,
    padding: 18,
  },
  postCardPressed: {
    opacity: 0.92,
  },
  postHeader: {
    alignItems: "center",
    flexDirection: "row",
  },
  postAvatar: {
    alignItems: "center",
    borderRadius: 22,
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  postAvatarText: {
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
  postStats: {
    borderBottomColor: "#E2E8F0",
    borderBottomWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 18,
    paddingBottom: 12,
  },
  postStatsText: {
    color: "#64748B",
    fontSize: 12,
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 14,
  },
  actionText: {
    color: "#475569",
    fontSize: 13,
    fontWeight: "700",
  },
  signOutButton: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#0A66C2",
    borderRadius: 999,
    borderWidth: 1.5,
    marginTop: 22,
    paddingVertical: 14,
  },
  signOutButtonPressed: {
    backgroundColor: "#F8FBFE",
  },
  signOutText: {
    color: "#0A66C2",
    fontSize: 14,
    fontWeight: "800",
  },
});
