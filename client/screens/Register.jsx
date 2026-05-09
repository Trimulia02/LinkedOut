import { useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput } from "react-native";
import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { useNavigation } from "@react-navigation/native";
import { COLORS } from "../constants/theme";
import LinkedOutBrand from "../components/LinkedOutBrand";

const REGISTER_MUTATION = gql`
  mutation Register(
    $name: String
    $username: String
    $email: String
    $password: String
  ) {
    register(
      name: $name
      username: $username
      email: $email
      password: $password
    ) {
      id
      name
      username
      email
    }
  }
`;

export default function Register() {
  const navigation = useNavigation();
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [register, { loading }] = useMutation(REGISTER_MUTATION);

  const handleRegister = async () => {
    if (!name.trim() || !username.trim() || !email.trim() || !password.trim()) {
      Alert.alert("All fields are required");
      return;
    }

    try {
      await register({
        variables: {
          name: name.trim(),
          username: username.trim(),
          email: email.trim(),
          password: password.trim(),
        },
      });

      Alert.alert("Account created", "Please sign in with your new account", [
        {
          text: "OK",
          onPress: () => navigation.goBack(),
        },
      ]);
    } catch (error) {
      Alert.alert("Register failed", error.message);
    }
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
        autoCapitalize="none"
        onChangeText={setPassword}
        placeholder="Password"
        placeholderTextColor="#94A3B8"
        secureTextEntry
        style={styles.input}
        value={password}
      />

      <Pressable
        disabled={loading}
        onPress={handleRegister}
        style={[styles.primaryButton, loading ? styles.primaryButtonDisabled : null]}
      >
        <Text style={styles.primaryButtonText}>
          {loading ? "Creating account..." : "Create account"}
        </Text>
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
  primaryButtonDisabled: {
    opacity: 0.65,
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
