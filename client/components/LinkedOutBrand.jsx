import { StyleSheet, Text, View } from "react-native";
import { COLORS } from "../constants/theme";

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
    color: COLORS.text,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  linkedTextDefault: {
    fontSize: 31,
  },
  linkedTextCompact: {
    fontSize: 22,
  },
  badge: {
    backgroundColor: COLORS.brand,
    borderRadius: 6,
    marginLeft: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeCompact: {
    borderRadius: 5,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: "800",
  },
  badgeTextCompact: {
    fontSize: 14,
  },
});
