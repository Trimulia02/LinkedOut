import { useMemo, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import LinkedOutBrand from "../components/LinkedOutBrand";
import { demoAccounts } from "../data/dummyData";

export default function Search() {
  const navigation = useNavigation();
  const [query, setQuery] = useState("");
  const [followed, setFollowed] = useState(() => new Set());

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return demoAccounts;
    }
    return demoAccounts.filter((account) => {
      return (
        account.name.toLowerCase().includes(normalized) ||
        account.username.toLowerCase().includes(normalized)
      );
    });
  }, [query]);

  const toggleFollow = (username) => {
    setFollowed((prev) => {
      const next = new Set(prev);
      if (next.has(username)) {
        next.delete(username);
      } else {
        next.add(username);
      }
      return next;
    });
  };

  return (
    <SafeAreaView edges={["top", "left", "right"]} style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.keyboardWrapper}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <LinkedOutBrand compact />
            <Pressable onPress={() => navigation.goBack()}>
              <Text style={styles.backText}>Back</Text>
            </Pressable>
          </View>

          <View style={styles.searchCard}>
            <Text style={styles.searchTitle}>Search people</Text>
            <Text style={styles.searchSubtitle}>
              Demo search aligned with server user fields.
            </Text>
            <TextInput
              autoCapitalize="none"
              autoCorrect={false}
              onChangeText={setQuery}
              placeholder="Search by name or username"
              placeholderTextColor="#94A3B8"
              style={styles.input}
              value={query}
            />
          </View>

          <View style={styles.resultsCard}>
            <Text style={styles.resultsTitle}>Results</Text>
            {results.length === 0 ? (
              <Text style={styles.emptyText}>No users found.</Text>
            ) : (
              results.map((account) => {
                const isFollowing = followed.has(account.username);
                return (
                  <View key={account.id} style={styles.resultRow}>
                    <View
                      style={[
                        styles.avatar,
                        { backgroundColor: account.accent },
                      ]}
                    >
                      <Text style={styles.avatarText}>{account.initials}</Text>
                    </View>
                    <View style={styles.resultMeta}>
                      <Text style={styles.resultName}>{account.name}</Text>
                      <Text style={styles.resultUsername}>
                        @{account.username}
                      </Text>
                      <Pressable
                        onPress={() =>
                          navigation.navigate("Profile", { userId: account.id })
                        }
                      >
                        <Text style={styles.profileLink}>View profile</Text>
                      </Pressable>
                    </View>
                    <Pressable
                      onPress={() => toggleFollow(account.username)}
                      style={({ pressed }) => [
                        styles.followButton,
                        isFollowing ? styles.followButtonActive : null,
                        pressed ? styles.followButtonPressed : null,
                      ]}
                    >
                      <Text
                        style={
                          isFollowing
                            ? styles.followButtonTextActive
                            : styles.followButtonText
                        }
                      >
                        {isFollowing ? "Following" : "Follow"}
                      </Text>
                    </Pressable>
                  </View>
                );
              })
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#EEF3F8",
    flex: 1,
  },
  keyboardWrapper: {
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
  backText: {
    color: "#0A66C2",
    fontSize: 13,
    fontWeight: "700",
  },
  searchCard: {
    backgroundColor: "#FFFFFF",
    borderColor: "#D8E4F0",
    borderRadius: 24,
    borderWidth: 1,
    padding: 18,
  },
  searchTitle: {
    color: "#0F172A",
    fontSize: 18,
    fontWeight: "800",
  },
  searchSubtitle: {
    color: "#64748B",
    fontSize: 13,
    marginTop: 6,
  },
  input: {
    backgroundColor: "#F8FAFC",
    borderColor: "#E2E8F0",
    borderRadius: 14,
    borderWidth: 1,
    color: "#0F172A",
    fontSize: 14,
    marginTop: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  resultsCard: {
    backgroundColor: "#FFFFFF",
    borderColor: "#D8E4F0",
    borderRadius: 24,
    borderWidth: 1,
    marginTop: 16,
    padding: 18,
  },
  resultsTitle: {
    color: "#0F172A",
    fontSize: 16,
    fontWeight: "800",
  },
  emptyText: {
    color: "#94A3B8",
    fontSize: 13,
    marginTop: 10,
  },
  resultRow: {
    alignItems: "center",
    flexDirection: "row",
    marginTop: 14,
  },
  avatar: {
    alignItems: "center",
    borderRadius: 18,
    height: 36,
    justifyContent: "center",
    width: 36,
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
  },
  resultMeta: {
    flex: 1,
    marginLeft: 12,
  },
  resultName: {
    color: "#0F172A",
    fontSize: 14,
    fontWeight: "800",
  },
  resultUsername: {
    color: "#64748B",
    fontSize: 12,
    marginTop: 2,
  },
  profileLink: {
    color: "#0A66C2",
    fontSize: 12,
    fontWeight: "700",
    marginTop: 6,
  },
  followButton: {
    alignItems: "center",
    borderColor: "#0A66C2",
    borderRadius: 999,
    borderWidth: 1.5,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  followButtonActive: {
    backgroundColor: "#0A66C2",
  },
  followButtonPressed: {
    opacity: 0.9,
  },
  followButtonText: {
    color: "#0A66C2",
    fontSize: 12,
    fontWeight: "800",
  },
  followButtonTextActive: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
  },
});
