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
    <SafeAreaView edges={["top"]} style={styles.container}>
      <ScrollView contentContainerStyle={styles.contentContainer}>
        {route.params?.userId && !isViewerProfile ? (
          <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
            <Text style={styles.backText}>← Back</Text>
          </Pressable>
        ) : null}

        <View style={styles.banner} />

        <View style={styles.card}>
          <View style={styles.profileHeaderRow}>
            <View style={styles.avatarWrapper}>
              <AppAvatar bordered size={84} user={user} />
            </View>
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
                  {loadingFollow ? "..." : isFollowing ? "✓ Following" : "+ Follow"}
                </Text>
              </Pressable>
            ) : null}
          </View>

          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.username}>@{user.username}</Text>
          <Text style={styles.email}>{user.email}</Text>

          <View style={styles.statsRow}>
            <Text style={styles.statCount}>{followers.length}</Text>
            <Text style={styles.statLabel}> {followers.length === 1 ? "follower" : "followers"}</Text>
            <Text style={styles.statDot}> · </Text>
            <Text style={styles.statCount}>{followings.length}</Text>
            <Text style={styles.statLabel}> following</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Followers{followers.length > 0 ? ` · ${followers.length}` : ""}
          </Text>
          {followers.length ? (
            followers.map((account) => (
              <Pressable
                key={account.id}
                onPress={() =>
                  navigation.navigate("ProfileDetail", { userId: account.id })
                }
                style={styles.listRow}
              >
                <AppAvatar size={36} user={account} />
                <View style={styles.listItemInfo}>
                  <Text style={styles.listName}>{account.name}</Text>
                  <Text style={styles.listSub}>@{account.username}</Text>
                </View>
              </Pressable>
            ))
          ) : (
            <Text style={styles.listText}>No followers yet</Text>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Following{followings.length > 0 ? ` · ${followings.length}` : ""}
          </Text>
          {followings.length ? (
            followings.map((account) => (
              <Pressable
                key={account.id}
                onPress={() =>
                  navigation.navigate("ProfileDetail", { userId: account.id })
                }
                style={styles.listRow}
              >
                <AppAvatar size={36} user={account} />
                <View style={styles.listItemInfo}>
                  <Text style={styles.listName}>{account.name}</Text>
                  <Text style={styles.listSub}>@{account.username}</Text>
                </View>
              </Pressable>
            ))
          ) : (
            <Text style={styles.listText}>No following yet</Text>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Posts{posts.length > 0 ? ` · ${posts.length}` : ""}
          </Text>
          {loadingPosts ? (
            <View style={styles.inlineLoading}>
              <ActivityIndicator color={COLORS.brand} size="small" />
              <Text style={[styles.listText, { marginLeft: 8 }]}>Loading posts...</Text>
            </View>
          ) : postsError ? (
            <Text style={[styles.listText, { color: "#DC2626" }]}>{postsError.message}</Text>
          ) : posts.length ? (
            posts.map((post) => (
              <Pressable
                key={post.id}
                onPress={() => navigation.navigate("PostDetail", { postId: post.id })}
                style={styles.postRow}
              >
                <Text style={styles.postSnippet} numberOfLines={2}>
                  {post.content}
                </Text>
                <Text style={styles.postMeta}>
                  {post.likes?.length || 0} likes · {post.comments?.length || 0} comments
                </Text>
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
    paddingBottom: 20,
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
    height: 110,
    marginHorizontal: -10,
    marginTop: -10,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderRadius: 10,
    borderWidth: 1,
    marginTop: 10,
    padding: 16,
  },
  profileHeaderRow: {
    alignItems: "flex-end",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: -52,
  },
  avatarWrapper: {},
  name: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: "700",
    marginTop: 12,
  },
  username: {
    color: COLORS.textMuted,
    fontSize: 14,
    marginTop: 3,
  },
  email: {
    color: COLORS.textMuted,
    fontSize: 13,
    marginTop: 2,
  },
  statsRow: {
    alignItems: "center",
    flexDirection: "row",
    marginTop: 10,
  },
  statCount: {
    color: COLORS.brand,
    fontSize: 14,
    fontWeight: "700",
  },
  statLabel: {
    color: COLORS.textMuted,
    fontSize: 14,
  },
  statDot: {
    color: COLORS.borderStrong,
    fontSize: 14,
  },
  followButton: {
    alignItems: "center",
    backgroundColor: COLORS.brand,
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  followButtonActive: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.borderStrong,
    borderWidth: 1,
  },
  followButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "700",
  },
  followButtonTextActive: {
    color: COLORS.textMuted,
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
    flexDirection: "row",
    paddingVertical: 12,
  },
  listRow: {
    alignItems: "center",
    borderTopColor: COLORS.border,
    borderTopWidth: 1,
    flexDirection: "row",
    paddingVertical: 10,
  },
  listItemInfo: {
    flex: 1,
    marginLeft: 10,
  },
  listName: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "600",
  },
  listSub: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  postRow: {
    borderTopColor: COLORS.border,
    borderTopWidth: 1,
    paddingVertical: 12,
  },
  postSnippet: {
    color: COLORS.text,
    fontSize: 14,
    lineHeight: 20,
  },
  postMeta: {
    color: COLORS.textSoft,
    fontSize: 12,
    marginTop: 4,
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
