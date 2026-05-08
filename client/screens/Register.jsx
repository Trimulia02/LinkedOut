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
import { useNavigation } from "@react-navigation/native";
import LinkedOutBrand from "../components/LinkedOutBrand";

export default function Register() {
  const navigation = useNavigation();
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRegister = async () => {
    if (isSubmitting) {
      return;
    }

    if (!name || !username || !email || !password) {
      Alert.alert("Missing details", "Please fill in all fields.");
      return;
    }

    setIsSubmitting(true);

    Alert.alert("Account created", "Demo only: use your username to sign in.");
    setIsSubmitting(false);
    navigation.navigate("Login");
  };

  return (
    <SafeAreaView edges={["top", "left", "right"]} style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.keyboardWrapper}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.backgroundOrbTop} />
          <View style={styles.backgroundOrbBottom} />

          <View style={styles.heroBlock}>
            <LinkedOutBrand />
            <Text style={styles.heroTitle}>Create your LinkedOut profile.</Text>
          </View>

          <View style={styles.formCard}>
            <Text style={styles.cardTitle}>Create account</Text>
            <Text style={styles.cardSubtitle}>
              Fill in your details to register on LinkedOut (demo only).
            </Text>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Full name</Text>
              <TextInput
                autoCapitalize="words"
                onChangeText={setName}
                placeholder="Full name"
                placeholderTextColor="#94A3B8"
                style={styles.input}
                value={name}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Username</Text>
              <TextInput
                autoCapitalize="none"
                autoCorrect={false}
                onChangeText={setUsername}
                placeholder="username"
                placeholderTextColor="#94A3B8"
                style={styles.input}
                value={username}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Email</Text>
              <TextInput
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="email-address"
                onChangeText={setEmail}
                placeholder="name@linkedout.dev"
                placeholderTextColor="#94A3B8"
                style={styles.input}
                value={email}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Password</Text>
              <TextInput
                onChangeText={setPassword}
                placeholder="Create a password"
                placeholderTextColor="#94A3B8"
                secureTextEntry
                style={styles.input}
                value={password}
              />
            </View>

            <Pressable
              onPress={handleRegister}
              style={({ pressed }) => [
                styles.registerButton,
                pressed ? styles.registerButtonPressed : null,
                isSubmitting ? styles.registerButtonDisabled : null,
              ]}
            >
              <Text style={styles.registerButtonText}>
                {isSubmitting ? "Creating account..." : "Create account"}
              </Text>
            </Pressable>

            <Pressable
              onPress={() => navigation.goBack()}
              style={styles.backLink}
            >
              <Text style={styles.backLinkText}>Back to sign in</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#EEF3F8",
    flex: 1,
  },
  keyboardWrapper: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 32,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  backgroundOrbTop: {
    backgroundColor: "#DCEEFF",
    borderRadius: 160,
    height: 220,
    opacity: 0.7,
    position: "absolute",
    right: -70,
    top: -50,
    width: 220,
  },
  backgroundOrbBottom: {
    backgroundColor: "#C7E0FA",
    borderRadius: 120,
    bottom: 120,
    height: 170,
    left: -90,
    opacity: 0.45,
    position: "absolute",
    width: 170,
  },
  heroBlock: {
    marginBottom: 24,
    marginTop: 12,
  },
  heroTitle: {
    color: "#0F172A",
    fontSize: 32,
    fontWeight: "800",
    letterSpacing: -1.1,
    lineHeight: 40,
    marginTop: 20,
  },
  formCard: {
    backgroundColor: "#FFFFFF",
    borderColor: "#D8E4F0",
    borderRadius: 28,
    borderWidth: 1,
    padding: 22,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
  },
  cardTitle: {
    color: "#0F172A",
    fontSize: 20,
    fontWeight: "800",
  },
  cardSubtitle: {
    color: "#64748B",
    fontSize: 14,
    lineHeight: 22,
    marginTop: 8,
  },
  inputGroup: {
    marginTop: 18,
  },
  inputLabel: {
    color: "#1E293B",
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#F8FAFC",
    borderColor: "#E2E8F0",
    borderRadius: 14,
    borderWidth: 1,
    color: "#0F172A",
    fontSize: 15,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  registerButton: {
    alignItems: "center",
    backgroundColor: "#0A66C2",
    borderRadius: 999,
    marginTop: 22,
    paddingVertical: 14,
  },
  registerButtonPressed: {
    opacity: 0.85,
  },
  registerButtonDisabled: {
    opacity: 0.6,
  },
  registerButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
  },
  backLink: {
    alignItems: "center",
    marginTop: 16,
  },
  backLinkText: {
    color: "#0A66C2",
    fontSize: 13,
    fontWeight: "700",
  },
});
