import { useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { COLORS } from "../constants/theme";
import LinkedOutBrand from "../components/LinkedOutBrand";

export default function Register() {
  const navigation = useNavigation();
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    if (!name || !username || !email || !password) {
      Alert.alert("All fields are required");
      return;
    }

    Alert.alert("Register preview only");
    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <LinkedOutBrand />
      <Text style={styles.title}>Create account</Text>

      <TextInput
        onChangeText={setName}
        placeholder="Full name"
        placeholderTextColor="#94A3B8"
        style={styles.input}
        value={name}
      />
      <TextInput
        autoCapitalize="none"
        onChangeText={setUsername}
        placeholder="Username"
        placeholderTextColor="#94A3B8"
        style={styles.input}
        value={username}
      />
      <TextInput
        autoCapitalize="none"
        keyboardType="email-address"
        onChangeText={setEmail}
        placeholder="Email"
        placeholderTextColor="#94A3B8"
        style={styles.input}
        value={email}
      />
      <TextInput
        onChangeText={setPassword}
        placeholder="Password"
        placeholderTextColor="#94A3B8"
        secureTextEntry
        style={styles.input}
        value={password}
      />

      <Pressable onPress={handleRegister} style={styles.primaryButton}>
        <Text style={styles.primaryButtonText}>Create account</Text>
      </Pressable>

      <Pressable onPress={() => navigation.goBack()} style={styles.secondaryButton}>
        <Text style={styles.secondaryButtonText}>Back to sign in</Text>
      </Pressable>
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
    marginTop: 12,
  },
  secondaryButtonText: {
    color: COLORS.brand,
    fontSize: 14,
    fontWeight: "700",
  },
});
