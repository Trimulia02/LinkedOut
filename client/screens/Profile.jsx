import { useContext } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useRoute } from "@react-navigation/native";
import { AuthContext } from "../contexts/authContext";
import { COLORS } from "../constants/theme";
import AppAvatar from "../components/AppAvatar";
import { demoAccounts, demoFollows, demoPosts } from "../data/dummyData";

export default function Profile({
  defaultUserId = null,
  isViewerProfile = false,
}) {
  const navigation = useNavigation();
  const route = useRoute();
  const { activeUser, signOut } = useContext(AuthContext);

  const userId = route.params?.userId || defaultUserId || activeUser?.id;
  const user = demoAccounts.find((account) => account.id === userId) || demoAccounts[0];
  const isOwnProfile = user.id === activeUser?.id;

  const followers = demoFollows
    .filter((follow) => follow.followingId === user.id)
    .map((follow) =>
      demoAccounts.find((account) => account.id === follow.followerId),
    )
    .filter(Boolean);

  const followings = demoFollows
    .filter((follow) => follow.followerId === user.id)
    .map((follow) =>
      demoAccounts.find((account) => account.id === follow.followingId),
    )
    .filter(Boolean);

  const posts = demoPosts.filter((post) => post.authorId === user.id);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.contentContainer}>
        {route.params?.userId && !isViewerProfile ? (
          <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
            <Text style={styles.backText}>Back</Text>
          </Pressable>
        ) : null}

        <View style={[styles.banner, { backgroundColor: user.bannerColor }]} />

        <View style={styles.card}>
          <View style={styles.avatarWrapper}>
            <AppAvatar size={80} user={user} />
          </View>
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.text}>{user.headline}</Text>
          <Text style={styles.text}>{user.location}</Text>
          <Text style={styles.email}>{user.email}</Text>
          <Text style={styles.about}>{user.about}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Followers</Text>
          {followers.length ? (
            followers.map((account) => (
              <Text key={account.id} style={styles.listText}>
                {account.name}
              </Text>
            ))
          ) : (
            <Text style={styles.listText}>No followers yet</Text>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Following</Text>
          {followings.length ? (
            followings.map((account) => (
              <Text key={account.id} style={styles.listText}>
                {account.name}
              </Text>
            ))
          ) : (
            <Text style={styles.listText}>No following yet</Text>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Posts</Text>
          {posts.length ? (
            posts.map((post) => (
              <Pressable
                key={post.id}
                onPress={() => navigation.navigate("PostDetail", { postId: post.id })}
              >
                <Text style={styles.listText}>{post.content}</Text>
              </Pressable>
            ))
          ) : (
            <Text style={styles.listText}>No posts yet</Text>
          )}
        </View>

        {isOwnProfile ? (
          <Pressable onPress={signOut} style={styles.logoutButton}>
            <Text style={styles.logoutText}>Logout</Text>
          </Pressable>
        ) : null}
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
  banner: {
    borderRadius: 10,
    height: 120,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderRadius: 10,
    borderWidth: 1,
    marginTop: 10,
    padding: 16,
  },
  avatarWrapper: {
    marginTop: -56,
  },
  name: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: "700",
    marginTop: 8,
  },
  text: {
    color: COLORS.textMuted,
    fontSize: 14,
    marginTop: 4,
  },
  email: {
    color: COLORS.brand,
    fontSize: 14,
    marginTop: 4,
  },
  about: {
    color: COLORS.text,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 12,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  listText: {
    borderTopColor: COLORS.border,
    borderTopWidth: 1,
    color: COLORS.textMuted,
    fontSize: 13,
    paddingVertical: 10,
  },
  logoutButton: {
    alignItems: "center",
    backgroundColor: COLORS.surface,
    borderColor: COLORS.brand,
    borderRadius: 20,
    borderWidth: 1,
    marginTop: 10,
    paddingVertical: 12,
  },
  logoutText: {
    color: COLORS.brand,
    fontSize: 14,
    fontWeight: "700",
  },
});
