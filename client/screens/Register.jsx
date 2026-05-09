import { useState } from "react";
import {
  Alert,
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
  const [errorMsg, setErrorMsg] = useState("");
  const [register, { loading }] = useMutation(REGISTER_MUTATION);

  const clearError = () => setErrorMsg("");

  const handleRegister = async () => {
    setErrorMsg("");
    if (!name.trim() || !username.trim() || !email.trim() || !password.trim()) {
      setErrorMsg("All fields are required");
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

          <Text style={styles.title}>Create account</Text>

          {errorMsg ? (
            <View style={styles.errorBox}>
              <Text style={styles.errorBoxText}>{errorMsg}</Text>
            </View>
          ) : null}

          <TextInput
            onChangeText={(val) => { setName(val); clearError(); }}
            placeholder="Full name"
            placeholderTextColor={COLORS.textSoft}
            style={styles.input}
            value={name}
          />
          <TextInput
            autoCapitalize="none"
            onChangeText={(val) => { setUsername(val); clearError(); }}
            placeholder="Username"
            placeholderTextColor={COLORS.textSoft}
            style={styles.input}
            value={username}
          />
          <TextInput
            autoCapitalize="none"
            keyboardType="email-address"
            onChangeText={(val) => { setEmail(val); clearError(); }}
            placeholder="Email"
            placeholderTextColor={COLORS.textSoft}
            style={styles.input}
            value={email}
          />
          <TextInput
            autoCapitalize="none"
            onChangeText={(val) => { setPassword(val); clearError(); }}
            placeholder="Password"
            placeholderTextColor={COLORS.textSoft}
            secureTextEntry
            style={styles.input}
            value={password}
          />

          <Pressable
            disabled={loading}
            onPress={handleRegister}
            style={({ pressed }) => [
              styles.primaryButton,
              loading ? styles.primaryButtonDisabled : null,
              pressed && !loading ? { opacity: 0.85 } : null,
            ]}
          >
            <Text style={styles.primaryButtonText}>
              {loading ? "Creating account..." : "Agree & Join"}
            </Text>
          </Pressable>

          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or</Text>
            <View style={styles.dividerLine} />
          </View>

          <Pressable
            onPress={() => navigation.goBack()}
            style={({ pressed }) => [
              styles.secondaryButton,
              pressed ? { opacity: 0.75 } : null,
            ]}
          >
            <Text style={styles.secondaryButtonText}>Already on LinkedOut? Sign in</Text>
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
    marginBottom: 24,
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
