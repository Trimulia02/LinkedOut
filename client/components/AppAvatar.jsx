import { StyleSheet, Text, View } from "react-native";
import { COLORS } from "../constants/theme";

export default function AppAvatar({
  user,
  size = 44,
  style,
  textStyle,
  bordered = false,
}) {
  const initials =
    user?.initials ||
    (user?.name || "LinkedOut")
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join("");

  return (
    <View
      style={[
        styles.avatar,
        {
          backgroundColor: user?.accent || COLORS.brand,
          borderRadius: size / 2,
          height: size,
          width: size,
        },
        bordered ? styles.bordered : null,
        style,
      ]}
    >
      <Text
        style={[
          styles.text,
          {
            fontSize: Math.max(12, Math.round(size * 0.34)),
          },
          textStyle,
        ]}
      >
        {initials}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    alignItems: "center",
    justifyContent: "center",
  },
  bordered: {
    borderColor: COLORS.white,
    borderWidth: 2,
  },
  text: {
    color: COLORS.white,
    fontWeight: "800",
  },
});
