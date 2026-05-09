import { useContext } from "react";
import { ActivityIndicator, Alert, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { gql } from "@apollo/client";
import { useMutation, useQuery } from "@apollo/client/react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { AuthContext } from "../contexts/authContext";
import { COLORS } from "../constants/theme";
import AppAvatar from "../components/AppAvatar";
import LinkedOutBrand from "../components/LinkedOutBrand";
import PostCard from "../components/PostCard";

const GET_POSTS = gql`
  query GetPosts {
    getPosts {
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

export default function Home() {
  const navigation = useNavigation();
  const { activeUser } = useContext(AuthContext);
  const { loading, error, data, refetch } = useQuery(GET_POSTS);
  const [likePost, { loading: loadingLike }] = useMutation(LIKE_POST);

  const posts = data?.getPosts || [];

  const goToPostDetail = (postId) => {
    navigation.navigate("PostDetail", { postId });
  };

  const handleLike = async (postId) => {
    try {
      await likePost({ variables: { postId } });
      await refetch();
    } catch (error) {
      Alert.alert("Like failed", error.message);
    }
  };

  if (loading) {
    return (
      <SafeAreaView edges={["top"]} style={styles.container}>
        <View style={styles.topBar}>
          <LinkedOutBrand compact />
        </View>
        <View style={styles.centerContainer}>
          <ActivityIndicator color={COLORS.brand} size="large" />
          <Text style={styles.centerText}>Loading posts...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView edges={["top"]} style={styles.container}>
        <View style={styles.topBar}>
          <LinkedOutBrand compact />
        </View>
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>{error.message}</Text>
          <Pressable onPress={() => refetch()} style={styles.retryButton}>
            <Text style={styles.retryText}>Try again</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={["top"]} style={styles.container}>
      <View style={styles.topBar}>
        <LinkedOutBrand compact />
        <Pressable
          onPress={() =>
            navigation.navigate("ProfileDetail", { userId: activeUser?.id })
          }
        >
          <AppAvatar bordered size={34} user={activeUser} />
        </Pressable>
      </View>

      <FlatList
        contentContainerStyle={styles.contentContainer}
        data={posts}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View style={styles.startPostCard}>
            <View style={styles.startPostRow}>
              <AppAvatar size={42} user={activeUser} />
              <Pressable
                onPress={() => navigation.navigate("CreatedPost")}
                style={styles.startPostButton}
              >
                <Text style={styles.startPostText}>Start a post</Text>
              </Pressable>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No posts yet</Text>
            <Text style={styles.emptyText}>
              Be the first to share something with your network.
            </Text>
            <Pressable
              onPress={() => navigation.navigate("CreatedPost")}
              style={styles.emptyButton}
            >
              <Text style={styles.emptyButtonText}>Create a post</Text>
            </Pressable>
          </View>
        }
        renderItem={({ item }) => (
          <PostCard
            author={item.author}
            commentsCount={item.comments?.length || 0}
            likedByViewer={item.likes?.some(
              (like) => like.username === activeUser?.username,
            )}
            likeDisabled={loadingLike}
            onCommentPress={() => goToPostDetail(item.id)}
            onLikePress={() => handleLike(item.id)}
            onPress={() => goToPostDetail(item.id)}
            onProfilePress={() =>
              navigation.navigate("ProfileDetail", {
                userId: item.author?.id || item.authorId,
              })
            }
            post={item}
          />
        )}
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
  topBar: {
    alignItems: "center",
    backgroundColor: COLORS.surface,
    borderBottomColor: COLORS.border,
    borderBottomWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  centerContainer: {
    alignItems: "center",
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
  retryButton: {
    borderColor: COLORS.brand,
    borderRadius: 20,
    borderWidth: 1,
    marginTop: 16,
    paddingHorizontal: 24,
    paddingVertical: 10,
  },
  retryText: {
    color: COLORS.brand,
    fontSize: 14,
    fontWeight: "700",
  },
  contentContainer: {
    padding: 8,
    paddingBottom: 20,
  },
  startPostCard: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 8,
    padding: 14,
  },
  startPostRow: {
    alignItems: "center",
    flexDirection: "row",
  },
  startPostButton: {
    borderColor: COLORS.borderStrong,
    borderRadius: 24,
    borderWidth: 1,
    flex: 1,
    marginLeft: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  startPostText: {
    color: COLORS.textMuted,
    fontSize: 14,
  },
  emptyCard: {
    alignItems: "center",
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderRadius: 10,
    borderWidth: 1,
    padding: 32,
  },
  emptyTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 6,
  },
  emptyText: {
    color: COLORS.textMuted,
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
  },
  emptyButton: {
    backgroundColor: COLORS.brand,
    borderRadius: 20,
    marginTop: 16,
    paddingHorizontal: 24,
    paddingVertical: 10,
  },
  emptyButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "700",
  },
});
