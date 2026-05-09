import { useContext } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { AuthContext } from "../contexts/authContext";
import { COLORS } from "../constants/theme";
import AppAvatar from "../components/AppAvatar";
import LinkedOutBrand from "../components/LinkedOutBrand";
import PostCard from "../components/PostCard";
import { demoAccounts, demoPosts } from "../data/dummyData";

export default function Home() {
  const navigation = useNavigation();
  const { activeUser } = useContext(AuthContext);

  const posts = [...demoPosts].sort((a, b) => {
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  const suggestions = demoAccounts
    .filter((account) => account.id !== activeUser?.id)
    .slice(0, 3);

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        contentContainerStyle={styles.contentContainer}
        data={posts}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View>
            <View style={styles.topBar}>
              <LinkedOutBrand compact />
              <AppAvatar size={38} user={activeUser} />
            </View>

            <View style={styles.card}>
              <View style={styles.startPostRow}>
                <AppAvatar size={44} user={activeUser} />
                <Pressable
                  onPress={() => navigation.navigate("CreatedPost")}
                  style={styles.startPostButton}
                >
                  <Text style={styles.startPostText}>Start a post</Text>
                </Pressable>
              </View>
            </View>

            <View style={styles.card}>
              <Text style={styles.sectionTitle}>People you may know</Text>
              {suggestions.map((user) => (
                <Pressable
                  key={user.id}
                  onPress={() =>
                    navigation.navigate("ProfileDetail", { userId: user.id })
                  }
                  style={styles.userRow}
                >
                  <AppAvatar size={40} user={user} />
                  <View style={{ flex: 1, marginLeft: 10 }}>
                    <Text style={styles.userName}>{user.name}</Text>
                    <Text style={styles.userText}>{user.headline}</Text>
                  </View>
                  <Text style={styles.viewText}>View</Text>
                </Pressable>
              ))}
            </View>
          </View>
        }
        renderItem={({ item }) => {
          const author = demoAccounts.find(
            (account) => account.id === item.authorId,
          );

          return (
            <PostCard
              author={author}
              commentsCount={item.comments.length}
              onPress={() =>
                navigation.navigate("PostDetail", { postId: item.id })
              }
              onProfilePress={() =>
                navigation.navigate("ProfileDetail", { userId: item.authorId })
              }
              post={item}
            />
          );
        }}
        showsVerticalScrollIndicator={false}
      />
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
  topBar: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 10,
    padding: 16,
  },
  startPostRow: {
    alignItems: "center",
    flexDirection: "row",
  },
  startPostButton: {
    borderColor: COLORS.borderStrong,
    borderRadius: 20,
    borderWidth: 1,
    flex: 1,
    marginLeft: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  startPostText: {
    color: COLORS.textMuted,
    fontSize: 14,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  userRow: {
    alignItems: "center",
    borderTopColor: COLORS.border,
    borderTopWidth: 1,
    flexDirection: "row",
    paddingVertical: 12,
  },
  userName: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "700",
  },
  userText: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  viewText: {
    color: COLORS.brand,
    fontSize: 13,
    fontWeight: "700",
  },
});
