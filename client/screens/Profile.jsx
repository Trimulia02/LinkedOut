import { useContext } from "react";
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { gql } from "@apollo/client";
import { useMutation, useQuery } from "@apollo/client/react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useRoute } from "@react-navigation/native";
import { AuthContext } from "../contexts/authContext";
import { COLORS } from "../constants/theme";
import AppAvatar from "../components/AppAvatar";

const GET_USER_PROFILE = gql`
  query GetUserById($id: ID!) {
    getUserById(id: $id) {
      id
      name
      username
      email
      followers {
        id
        name
        username
        email
      }
      followings {
        id
        name
        username
        email
      }
    }
  }
`;

const GET_POSTS = gql`
  query GetProfilePosts {
    getPosts {
      id
      content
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

const FOLLOW_USER = gql`
  mutation FollowUser($followingId: ID!) {
    followUser(followingId: $followingId) {
      id
      followerId
      followingId
      createdAt
      updatedAt
    }
  }
`;

export default function Profile({
  defaultUserId = null,
  isViewerProfile = false,
}) {
  const navigation = useNavigation();
  const route = useRoute();
  const { activeUser, signOut } = useContext(AuthContext);

  const userId = route.params?.userId || defaultUserId || activeUser?.id;
  const {
    loading: loadingProfile,
    error: profileError,
    data: profileData,
    refetch: refetchProfile,
  } = useQuery(GET_USER_PROFILE, {
    variables: {
      id: userId,
    },
    skip: !userId,
  });
  const {
    loading: loadingPosts,
    error: postsError,
    data: postsData,
  } = useQuery(GET_POSTS, {
    skip: !userId,
  });
  const [followUser, { loading: loadingFollow }] = useMutation(FOLLOW_USER, {
    refetchQueries: ["GetProfilePosts"],
  });

  const user = profileData?.getUserById;
  const isOwnProfile = user?.id === activeUser?.id;
  const followers = user?.followers || [];
  const followings = user?.followings || [];
  const isFollowing = followers.some(
    (follower) => follower.id === activeUser?.id,
  );
  const posts = (postsData?.getPosts || []).filter(
    (post) => post.authorId === user?.id || post.author?.id === user?.id,
  );

  const handleFollow = async () => {
    if (!user?.id) {
      return;
    }

    try {
      await followUser({
        variables: {
          followingId: user.id,
        },
      });
      await refetchProfile();
    } catch (error) {
      Alert.alert("Follow failed", error.message);
    }
  };

  if (!userId) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <Text style={styles.errorText}>Profile is not available</Text>
      </SafeAreaView>
    );
  }

  if (loadingProfile) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <ActivityIndicator color={COLORS.brand} size="large" />
        <Text style={styles.centerText}>Loading profile...</Text>
      </SafeAreaView>
    );
  }

  if (profileError) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <Text style={styles.errorText}>{profileError.message}</Text>
      </SafeAreaView>
    );
  }

  if (!user) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <Text style={styles.errorText}>Profile not found</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.contentContainer}>
        {route.params?.userId && !isViewerProfile ? (
          <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
            <Text style={styles.backText}>Back</Text>
          </Pressable>
        ) : null}

        <View style={styles.banner} />

        <View style={styles.card}>
          <View style={styles.avatarWrapper}>
            <AppAvatar size={80} user={user} />
          </View>
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.text}>@{user.username}</Text>
          <Text style={styles.email}>{user.email}</Text>
          {!isOwnProfile ? (
            <Pressable
              disabled={loadingFollow || isFollowing}
              onPress={handleFollow}
              style={[
                styles.followButton,
                isFollowing ? styles.followButtonActive : null,
              ]}
            >
              <Text
                style={[
                  styles.followButtonText,
                  isFollowing ? styles.followButtonTextActive : null,
                ]}
              >
                {loadingFollow
                  ? "Following..."
                  : isFollowing
                    ? "Following"
                    : "Follow"}
              </Text>
            </Pressable>
          ) : null}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Followers</Text>
          {followers.length ? (
            followers.map((account) => (
              <Pressable
                key={account.id}
                onPress={() =>
                  navigation.navigate("ProfileDetail", { userId: account.id })
                }
              >
                <Text style={styles.listText}>{account.name}</Text>
              </Pressable>
            ))
          ) : (
            <Text style={styles.listText}>No followers yet</Text>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Following</Text>
          {followings.length ? (
            followings.map((account) => (
              <Pressable
                key={account.id}
                onPress={() =>
                  navigation.navigate("ProfileDetail", { userId: account.id })
                }
              >
                <Text style={styles.listText}>{account.name}</Text>
              </Pressable>
            ))
          ) : (
            <Text style={styles.listText}>No following yet</Text>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Posts</Text>
          {loadingPosts ? (
            <View style={styles.inlineLoading}>
              <ActivityIndicator color={COLORS.brand} size="small" />
              <Text style={styles.listText}>Loading posts...</Text>
            </View>
          ) : postsError ? (
            <Text style={styles.listText}>{postsError.message}</Text>
          ) : posts.length ? (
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
  backButton: {
    marginBottom: 10,
  },
  backText: {
    color: COLORS.brand,
    fontSize: 14,
    fontWeight: "700",
  },
  banner: {
    backgroundColor: COLORS.brand,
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
  followButton: {
    alignItems: "center",
    borderColor: COLORS.brand,
    borderRadius: 20,
    borderWidth: 1,
    marginTop: 14,
    paddingVertical: 10,
  },
  followButtonActive: {
    backgroundColor: COLORS.brand,
  },
  followButtonText: {
    color: COLORS.brand,
    fontSize: 14,
    fontWeight: "700",
  },
  followButtonTextActive: {
    color: COLORS.white,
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
  inlineLoading: {
    alignItems: "center",
    borderTopColor: COLORS.border,
    borderTopWidth: 1,
    paddingVertical: 12,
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
