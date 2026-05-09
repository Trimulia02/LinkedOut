import { useContext, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { AuthContext } from "../contexts/authContext";
import { COLORS } from "../constants/theme";
import AppAvatar from "../components/AppAvatar";
import LinkedOutBrand from "../components/LinkedOutBrand";
import { demoAccounts } from "../data/dummyData";

export default function Login() {
  const navigation = useNavigation();
  const { signIn } = useContext(AuthContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const loginAccounts = demoAccounts.filter((item) => item.canLogin);

  const handleLogin = async () => {
    const account = demoAccounts.find((item) => {
      return (
        item.username.toLowerCase() === username.trim().toLowerCase() &&
        item.password === password
      );
    });

    if (!account) {
      Alert.alert("Username or password is wrong");
      return;
    }

    await signIn(account);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <LinkedOutBrand />
      <Text style={styles.title}>Sign in</Text>

      <TextInput
        autoCapitalize="none"
        autoCorrect={false}
        onChangeText={setUsername}
        placeholder="Username"
        placeholderTextColor="#94A3B8"
        style={styles.input}
        value={username}
      />

      <TextInput
        onChangeText={setPassword}
        placeholder="Password"
        placeholderTextColor="#94A3B8"
        secureTextEntry
        style={styles.input}
        value={password}
      />

      <Pressable onPress={handleLogin} style={styles.primaryButton}>
        <Text style={styles.primaryButtonText}>Sign in</Text>
      </Pressable>

      <Pressable onPress={() => navigation.navigate("Register")} style={styles.secondaryButton}>
        <Text style={styles.secondaryButtonText}>Create account</Text>
      </Pressable>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Demo Accounts</Text>
        {loginAccounts.map((account) => (
          <Pressable
            key={account.id}
            onPress={() => {
              setUsername(account.username);
              setPassword(account.password);
            }}
            style={styles.demoRow}
          >
            <AppAvatar size={40} user={account} />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={styles.demoName}>{account.name}</Text>
              <Text style={styles.demoText}>@{account.username}</Text>
              <Text style={styles.demoText}>{account.password}</Text>
            </View>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    flexGrow: 1,
    padding: 16,
  },
  title: {
    color: COLORS.text,
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 16,
    marginTop: 20,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.borderStrong,
    borderRadius: 10,
    borderWidth: 1,
    color: COLORS.text,
    fontSize: 15,
    marginBottom: 12,
    padding: 12,
  },
  primaryButton: {
    alignItems: "center",
    backgroundColor: COLORS.brand,
    borderRadius: 20,
    paddingVertical: 14,
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
  },
  secondaryButton: {
    alignItems: "center",
    marginBottom: 16,
    marginTop: 12,
  },
  secondaryButtonText: {
    color: COLORS.brand,
    fontSize: 14,
    fontWeight: "700",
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
  demoRow: {
    alignItems: "center",
    borderTopColor: COLORS.border,
    borderTopWidth: 1,
    flexDirection: "row",
    paddingVertical: 12,
  },
  demoName: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "700",
  },
  demoText: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
});
