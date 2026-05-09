import { useContext, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { AuthContext } from "../contexts/authContext";
import { COLORS } from "../constants/theme";
import AppAvatar from "../components/AppAvatar";
import { demoAccounts } from "../data/dummyData";

export default function Search() {
  const navigation = useNavigation();
  const { activeUser } = useContext(AuthContext);
  const [query, setQuery] = useState("");
  const [followed, setFollowed] = useState([]);

  const normalizedQuery = query.trim().toLowerCase();

  const results = demoAccounts.filter((user) => {
    if (user.id === activeUser?.id) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return (
      user.name.toLowerCase().includes(normalizedQuery) ||
      user.username.toLowerCase().includes(normalizedQuery)
    );
  });

  const toggleFollow = (userId) => {
    if (followed.includes(userId)) {
      setFollowed(followed.filter((id) => id !== userId));
    } else {
      setFollowed([...followed, userId]);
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
          {results.length ? (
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
                    <Text style={styles.userText}>{user.headline}</Text>
                  </View>
                </Pressable>
                <Pressable
                  onPress={() => toggleFollow(user.id)}
                  style={[
                    styles.followButton,
                    followed.includes(user.id) ? styles.followButtonActive : null,
                  ]}
                >
                  <Text
                    style={
                      followed.includes(user.id)
                        ? styles.followButtonTextActive
                        : styles.followButtonText
                    }
                  >
                    {followed.includes(user.id) ? "Following" : "Follow"}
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
  sectionTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  userRow: {
    borderTopColor: COLORS.border,
    borderTopWidth: 1,
    paddingVertical: 12,
  },
  userInfo: {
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
    marginTop: 10,
    paddingVertical: 10,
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
    fontSize: 13,
    fontWeight: "700",
  },
});
