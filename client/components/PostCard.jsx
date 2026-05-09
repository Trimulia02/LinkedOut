import { Feather } from "@expo/vector-icons";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { COLORS } from "../constants/theme";
import AppAvatar from "./AppAvatar";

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

  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d`;
}

export default function PostCard({
  post,
  author,
  onPress,
  onProfilePress,
  commentsCount,
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed ? styles.cardPressed : null]}
    >
      <View style={styles.header}>
        <Pressable onPress={onProfilePress} style={styles.authorRow}>
          <AppAvatar size={46} user={author} />
          <View style={styles.authorInfo}>
            <Text style={styles.authorName}>{author?.name || "Unknown user"}</Text>
            <Text style={styles.authorHeadline}>
              {author?.headline || (author?.username ? `@${author.username}` : "")}
            </Text>
            <Text style={styles.authorTime}>{getTimeLabel(post.createdAt)}</Text>
          </View>
        </Pressable>
        <Feather color={COLORS.textSoft} name="more-horizontal" size={20} />
      </View>

      <Text style={styles.content}>{post.content}</Text>

      {post.imgUrl ? (
        <Image source={{ uri: post.imgUrl }} style={styles.image} />
      ) : null}

      {post.tags?.length ? (
        <View style={styles.tagRow}>
          {post.tags.map((tag) => (
            <Text key={tag} style={styles.tag}>
              #{tag}
            </Text>
          ))}
        </View>
      ) : null}

      <View style={styles.statsRow}>
        <Text style={styles.statsText}>{post.likes?.length || 0} likes</Text>
        <Text style={styles.statsText}>{commentsCount} comments</Text>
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

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 10,
    padding: 16,
  },
  cardPressed: {
    opacity: 0.92,
  },
  header: {
    alignItems: "flex-start",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  authorRow: {
    flex: 1,
    flexDirection: "row",
    paddingRight: 10,
  },
  authorInfo: {
    flex: 1,
    marginLeft: 10,
  },
  authorName: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "700",
  },
  authorHeadline: {
    color: COLORS.textMuted,
    fontSize: 13,
    marginTop: 2,
  },
  authorTime: {
    color: COLORS.textSoft,
    fontSize: 12,
    marginTop: 2,
  },
  content: {
    color: COLORS.text,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 12,
  },
  image: {
    borderRadius: 10,
    height: 180,
    marginTop: 12,
    width: "100%",
  },
  tagRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 10,
  },
  tag: {
    color: COLORS.brand,
    fontSize: 13,
    fontWeight: "600",
    marginRight: 8,
    marginTop: 4,
  },
  statsRow: {
    borderBottomColor: COLORS.border,
    borderBottomWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 14,
    paddingBottom: 10,
  },
  statsText: {
    color: COLORS.textMuted,
    fontSize: 13,
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  actionText: {
    color: COLORS.textMuted,
    fontSize: 13,
    fontWeight: "700",
  },
});
