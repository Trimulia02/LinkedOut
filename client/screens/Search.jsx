import { useContext, useState } from "react";
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { gql } from "@apollo/client";
import { useMutation, useQuery } from "@apollo/client/react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { AuthContext } from "../contexts/authContext";
import { COLORS } from "../constants/theme";
import AppAvatar from "../components/AppAvatar";

const SEARCH_USERS = gql`
  query SearchUsers($keyword: String!) {
    searchUsers(keyword: $keyword) {
      id
      name
      username
      email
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

export default function Search() {
  const navigation = useNavigation();
  const { activeUser } = useContext(AuthContext);
  const [query, setQuery] = useState("");
  const [followedIds, setFollowedIds] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const keyword = query.trim();
  const { loading, error, data } = useQuery(SEARCH_USERS, {
    variables: {
      keyword,
    },
    skip: !keyword,
  });
  
  const [followUser, { loading: loadingFollow }] = useMutation(FOLLOW_USER);

  const results = (data?.searchUsers || []).filter(
    (user) => user.id !== activeUser?.id,
  );

  const handleFollow = async (userId) => {
    try {
      setSelectedUserId(userId);
      await followUser({
        variables: {
          followingId: userId,
        },
      });

      setFollowedIds((currentFollowedIds) => [
        ...currentFollowedIds,
        userId,
      ]);
    } catch (error) {
      if (error.message.includes("Already followed")) {
        setFollowedIds((currentFollowedIds) => [
          ...currentFollowedIds,
          userId,
        ]);
        return;
      }

      Alert.alert("Follow failed", error.message);
    } finally {
      setSelectedUserId(null);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.contentContainer}>
        <Text style={styles.pageTitle}>Search People</Text>

        <TextInput
          autoCapitalize="none"
          autoCorrect={false}
          onChangeText={setQuery}
          placeholder="Search by name or username"
          placeholderTextColor="#94A3B8"
          style={styles.input}
          value={query}
        />

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Results</Text>
          {!keyword ? (
            <Text style={styles.userText}>Type a name or username to search.</Text>
          ) : loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator color={COLORS.brand} size="small" />
              <Text style={[styles.userText, { marginLeft: 8 }]}>Searching...</Text>
            </View>
          ) : error ? (
            <Text style={[styles.userText, { color: "#DC2626" }]}>{error.message}</Text>
          ) : results.length ? (
            results.map((user) => (
              <View key={user.id} style={styles.userRow}>
                <Pressable
                  onPress={() =>
                    navigation.navigate("ProfileDetail", { userId: user.id })
                  }
                  style={styles.userInfo}
                >
                  <AppAvatar size={44} user={user} />
                  <View style={{ flex: 1, marginLeft: 10 }}>
                    <Text style={styles.userName}>{user.name}</Text>
                    <Text style={styles.userText}>@{user.username}</Text>
                    <Text style={styles.userText}>{user.email}</Text>
                  </View>
                </Pressable>
                <Pressable
                  disabled={
                    (loadingFollow && selectedUserId === user.id) ||
                    followedIds.includes(user.id)
                  }
                  onPress={() => handleFollow(user.id)}
                  style={[
                    styles.followButton,
                    followedIds.includes(user.id) ? styles.followButtonActive : null,
                  ]}
                >
                  <Text
                    style={[
                      styles.followButtonText,
                      followedIds.includes(user.id)
                        ? styles.followButtonTextActive
                        : null,
                    ]}
                  >
                    {selectedUserId === user.id
                      ? "..."
                      : followedIds.includes(user.id)
                        ? "Following"
                        : "Follow"}
                  </Text>
                </Pressable>
              </View>
            ))
          ) : (
            <Text style={styles.userText}>No users found.</Text>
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
  pageTitle: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 10,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.borderStrong,
    borderRadius: 10,
    borderWidth: 1,
    color: COLORS.text,
    fontSize: 14,
    marginBottom: 10,
    padding: 12,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderRadius: 10,
    borderWidth: 1,
    padding: 16,
  },
  loadingContainer: {
    alignItems: "center",
    flexDirection: "row",
    paddingVertical: 12,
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
  userInfo: {
    flex: 1,
    flexDirection: "row",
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
  followButton: {
    alignItems: "center",
    borderColor: COLORS.brand,
    borderRadius: 20,
    borderWidth: 1,
    marginLeft: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
    width: 90,
  },
  followButtonActive: {
    backgroundColor: COLORS.brand,
  },
  followButtonText: {
    color: COLORS.brand,
    fontSize: 13,
    fontWeight: "700",
  },
  followButtonTextActive: {
    color: "#fff",
  },
});
