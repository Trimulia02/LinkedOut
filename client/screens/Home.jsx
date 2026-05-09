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
      await likePost({
        variables: {
          postId,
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
        <Text style={styles.centerText}>Loading posts...</Text>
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
          </View>
        }
        ListEmptyComponent={
          <View style={styles.card}>
            <Text style={styles.emptyText}>No posts yet.</Text>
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
    color: COLORS.text,
    fontSize: 14,
    textAlign: "center",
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
  emptyText: {
    color: COLORS.textMuted,
    fontSize: 14,
  },
});
