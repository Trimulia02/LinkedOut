import { useContext, useState } from "react";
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
  const [errorMsg, setErrorMsg] = useState("");
  const [login, { loading }] = useMutation(LOGIN_MUTATION);

  const handleLogin = async () => {
    setErrorMsg("");
    if (!username.trim() || !password.trim()) {
      setErrorMsg("Username and password are required");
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
      setErrorMsg(error.message);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.brandRow}>
            <LinkedOutBrand />
          </View>

          <Text style={styles.tagline}>Welcome to your professional community</Text>
          <Text style={styles.title}>Sign in</Text>

          {errorMsg ? (
            <View style={styles.errorBox}>
              <Text style={styles.errorBoxText}>{errorMsg}</Text>
            </View>
          ) : null}

          <TextInput
            autoCapitalize="none"
            autoCorrect={false}
            onChangeText={(val) => { setUsername(val); setErrorMsg(""); }}
            placeholder="Username"
            placeholderTextColor={COLORS.textSoft}
            style={styles.input}
            value={username}
          />

          <TextInput
            autoCapitalize="none"
            onChangeText={(val) => { setPassword(val); setErrorMsg(""); }}
            placeholder="Password"
            placeholderTextColor={COLORS.textSoft}
            secureTextEntry
            style={styles.input}
            value={password}
          />

          <Pressable
            disabled={loading}
            onPress={handleLogin}
            style={({ pressed }) => [
              styles.primaryButton,
              loading ? styles.primaryButtonDisabled : null,
              pressed && !loading ? { opacity: 0.85 } : null,
            ]}
          >
            <Text style={styles.primaryButtonText}>
              {loading ? "Signing in..." : "Sign in"}
            </Text>
          </Pressable>

          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or</Text>
            <View style={styles.dividerLine} />
          </View>

          <Pressable
            onPress={() => navigation.navigate("Register")}
            style={({ pressed }) => [
              styles.secondaryButton,
              pressed ? { opacity: 0.75 } : null,
            ]}
          >
            <Text style={styles.secondaryButtonText}>New here? Create account</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: COLORS.surface,
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 28,
  },
  brandRow: {
    marginBottom: 32,
  },
  tagline: {
    color: COLORS.textMuted,
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 8,
  },
  title: {
    color: COLORS.text,
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 24,
  },
  errorBox: {
    backgroundColor: "#FEF2F2",
    borderColor: "#FECACA",
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 16,
    padding: 12,
  },
  errorBoxText: {
    color: "#DC2626",
    fontSize: 14,
    lineHeight: 20,
  },
  input: {
    backgroundColor: COLORS.background,
    borderColor: COLORS.borderStrong,
    borderRadius: 6,
    borderWidth: 1,
    color: COLORS.text,
    fontSize: 15,
    marginBottom: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  primaryButton: {
    alignItems: "center",
    backgroundColor: COLORS.brand,
    borderRadius: 24,
    marginTop: 4,
    paddingVertical: 15,
  },
  primaryButtonDisabled: {
    opacity: 0.65,
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  divider: {
    alignItems: "center",
    flexDirection: "row",
    marginVertical: 22,
  },
  dividerLine: {
    backgroundColor: COLORS.border,
    flex: 1,
    height: 1,
  },
  dividerText: {
    color: COLORS.textSoft,
    fontSize: 13,
    marginHorizontal: 12,
  },
  secondaryButton: {
    alignItems: "center",
    borderColor: COLORS.brand,
    borderRadius: 24,
    borderWidth: 1.5,
    paddingVertical: 14,
  },
  secondaryButtonText: {
    color: COLORS.brand,
    fontSize: 15,
    fontWeight: "700",
  },
});
