import { useMemo } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useRoute } from "@react-navigation/native";
import LinkedOutBrand from "../components/LinkedOutBrand";
import { demoAccounts } from "../data/dummyData";

export default function Profile() {
  const navigation = useNavigation();
  const route = useRoute();
  const { userId } = route.params || {};

  const user = useMemo(() => {
    return (
      demoAccounts.find((account) => account.id === userId) || demoAccounts[0]
    );
  }, [userId]);

  const followers = demoAccounts.filter((account) => account.id !== user.id);
  const followings = demoAccounts.filter((account) => account.id !== user.id);

  return (
    <SafeAreaView edges={["top", "left", "right"]} style={styles.safeArea}>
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

        <View style={styles.profileCard}>
          <View style={[styles.avatar, { backgroundColor: user.accent }]}>
            <Text style={styles.avatarText}>{user.initials}</Text>
          </View>
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.username}>@{user.username}</Text>
          <Text style={styles.email}>{user.email}</Text>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Followers</Text>
          <View style={styles.userList}>
            {followers.map((account) => (
              <View key={account.id} style={styles.userChip}>
                <Text style={styles.userChipText}>@{account.username}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Following</Text>
          <View style={styles.userList}>
            {followings.map((account) => (
              <View key={account.id} style={styles.userChip}>
                <Text style={styles.userChipText}>@{account.username}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#EEF3F8",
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
  profileCard: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#D8E4F0",
    borderRadius: 24,
    borderWidth: 1,
    padding: 20,
  },
  avatar: {
    alignItems: "center",
    borderRadius: 28,
    height: 56,
    justifyContent: "center",
    width: 56,
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
  },
  name: {
    color: "#0F172A",
    fontSize: 20,
    fontWeight: "800",
    marginTop: 12,
  },
  username: {
    color: "#475569",
    fontSize: 14,
    marginTop: 4,
  },
  email: {
    color: "#64748B",
    fontSize: 13,
    marginTop: 6,
  },
  sectionCard: {
    backgroundColor: "#FFFFFF",
    borderColor: "#D8E4F0",
    borderRadius: 24,
    borderWidth: 1,
    marginTop: 16,
    padding: 18,
  },
  sectionTitle: {
    color: "#0F172A",
    fontSize: 16,
    fontWeight: "800",
  },
  userList: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 12,
  },
  userChip: {
    backgroundColor: "#E7F3FF",
    borderRadius: 999,
    marginBottom: 8,
    marginRight: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  userChipText: {
    color: "#0A66C2",
    fontSize: 12,
    fontWeight: "700",
  },
});
