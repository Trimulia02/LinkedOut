import { useContext, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput } from "react-native";
import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { useNavigation } from "@react-navigation/native";
import { AuthContext } from "../contexts/authContext";
import { COLORS } from "../constants/theme";
import LinkedOutBrand from "../components/LinkedOutBrand";

const LOGIN_MUTATION = gql`
  mutation Login($username: String, $password: String) {
    login(username: $username, password: $password) {
      token
      message
      user {
        id
        name
        username
        email
      }
    }
  }
`;

export default function Login() {
  const navigation = useNavigation();
  const { signIn } = useContext(AuthContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [login, { loading }] = useMutation(LOGIN_MUTATION);

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      Alert.alert("Username and password are required");
      return;
    }

    try {
      const { data } = await login({
        variables: {
          username: username.trim(),
          password: password.trim(),
        },
      });

      const token = data?.login?.token;
      const user = data?.login?.user;

      if (!token || !user) {
        throw new Error("Invalid login response");
      }

      await signIn({ token, user });
    } catch (error) {
      Alert.alert("Login failed", error.message);
    }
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
        onPress={handleLogin}
        style={[styles.primaryButton, loading ? styles.primaryButtonDisabled : null]}
      >
        <Text style={styles.primaryButtonText}>
          {loading ? "Signing in..." : "Sign in"}
        </Text>
      </Pressable>

      <Pressable onPress={() => navigation.navigate("Register")} style={styles.secondaryButton}>
        <Text style={styles.secondaryButtonText}>Create account</Text>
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
