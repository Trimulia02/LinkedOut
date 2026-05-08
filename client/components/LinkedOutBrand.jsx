import { StyleSheet, Text, View } from "react-native";

export default function LinkedOutBrand({ compact = false }) {
  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.linkedText,
          compact ? styles.linkedTextCompact : styles.linkedTextDefault,
        ]}
      >
        Linked
      </Text>
      <View style={[styles.badge, compact ? styles.badgeCompact : null]}>
        <Text style={[styles.badgeText, compact ? styles.badgeTextCompact : null]}>
          Out
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    flexDirection: "row",
  },
  linkedText: {
    color: "#0F172A",
    fontWeight: "800",
    letterSpacing: -0.8,
  },
  linkedTextDefault: {
    fontSize: 30,
  },
  linkedTextCompact: {
    fontSize: 22,
  },
  badge: {
    backgroundColor: "#0A66C2",
    borderRadius: 8,
    marginLeft: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeCompact: {
    borderRadius: 7,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
  },
  badgeTextCompact: {
    fontSize: 14,
  },
});
