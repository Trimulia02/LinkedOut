import { useContext, useState } from "react";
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
import { AuthContext } from "../contexts/AuthContext";
import LinkedOutBrand from "../components/LinkedOutBrand";
import { demoAccounts } from "../data/dummyData";

function DemoAccountCard({ account, onAutoLogin, onFillForm }) {
  return (
    <View style={styles.demoCard}>
      <View style={styles.demoHeader}>
        <View
          style={[
            styles.avatar,
            {
              backgroundColor: account.accent,
            },
          ]}
        >
          <Text style={styles.avatarText}>{account.initials}</Text>
        </View>
        <View style={styles.demoMeta}>
          <Text style={styles.demoName}>{account.name}</Text>
          <Text style={styles.demoRole}>
            {account.role} • {account.username}
          </Text>
        </View>
      </View>

      <Text style={styles.demoHeadline}>{account.headline}</Text>
      <Text style={styles.demoCredential}>{account.email}</Text>
      <Text style={styles.demoCredential}>Password: {account.password}</Text>

      <View style={styles.demoActions}>
        <Pressable
          onPress={() => onFillForm(account)}
          style={({ pressed }) => [
            styles.secondaryAction,
            pressed ? styles.secondaryActionPressed : null,
          ]}
        >
          <Text style={styles.secondaryActionText}>Isi form</Text>
        </Pressable>
        <Pressable
          onPress={() => onAutoLogin(account)}
          style={({ pressed }) => [
            styles.primaryAction,
            pressed ? styles.primaryActionPressed : null,
          ]}
        >
          <Text style={styles.primaryActionText}>Masuk cepat</Text>
        </Pressable>
      </View>
    </View>
  );
}

export default function Login() {
  const { signIn } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fillForm = (account) => {
    setEmail(account.email);
    setPassword(account.password);
  };

  const signInWithAccount = async (account) => {
    if (isSubmitting) {
      return;
    }

    try {
      setIsSubmitting(true);
      await signIn(account);
    } catch (error) {
      Alert.alert("Login gagal", "Demo session belum bisa dibuka. Coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogin = async () => {
    if (isSubmitting) {
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    const matchedAccount = demoAccounts.find(
      (account) =>
        account.email.toLowerCase() === normalizedEmail &&
        account.password === password
    );

    if (!matchedAccount) {
      Alert.alert(
        "Akun demo tidak ditemukan",
        "Gunakan salah satu akun dummy LinkedOut di bawah untuk masuk."
      );
      return;
    }

    await signInWithAccount(matchedAccount);
  };

  const handleJoinPreview = () => {
    fillForm(demoAccounts[0]);
    Alert.alert(
      "Preview LinkedOut siap",
      "Saya sudah isi form dengan akun dummy pertama. Tinggal tap Sign in."
    );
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
            <Text style={styles.heroTitle}>Masuk ke jaringan profesionalmu.</Text>
            <Text style={styles.heroSubtitle}>
              Tampilan ini sengaja dibuat dekat dengan vibe LinkedIn, tapi dengan
              identitas baru bernama LinkedOut.
            </Text>
          </View>

          <View style={styles.formCard}>
            <Text style={styles.cardTitle}>Welcome back</Text>
            <Text style={styles.cardSubtitle}>
              Sign in untuk lihat preview feed dan dua dummy post yang sudah
              disiapkan.
            </Text>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Email</Text>
              <TextInput
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="email-address"
                onChangeText={setEmail}
                placeholder="nama@linkedout.dev"
                placeholderTextColor="#94A3B8"
                style={styles.input}
                value={email}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Password</Text>
              <TextInput
                onChangeText={setPassword}
                placeholder="Masukkan password"
                placeholderTextColor="#94A3B8"
                secureTextEntry
                style={styles.input}
                value={password}
              />
            </View>

            <Pressable
              onPress={handleLogin}
              style={({ pressed }) => [
                styles.loginButton,
                pressed ? styles.loginButtonPressed : null,
                isSubmitting ? styles.loginButtonDisabled : null,
              ]}
            >
              <Text style={styles.loginButtonText}>
                {isSubmitting ? "Signing in..." : "Sign in"}
              </Text>
            </Pressable>

            <Pressable onPress={handleJoinPreview} style={styles.joinButton}>
              <Text style={styles.joinButtonText}>Join LinkedOut</Text>
            </Pressable>
          </View>

          <View style={styles.demoSection}>
            <Text style={styles.sectionEyebrow}>2 Dummy Accounts</Text>
            <Text style={styles.sectionTitle}>Pilih akun demo untuk preview</Text>
            <Text style={styles.sectionSubtitle}>
              Tap card untuk isi form, atau langsung masuk cepat tanpa backend.
            </Text>

            {demoAccounts.map((account) => (
              <DemoAccountCard
                account={account}
                key={account.id}
                onAutoLogin={signInWithAccount}
                onFillForm={fillForm}
              />
            ))}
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
    fontSize: 34,
    fontWeight: "800",
    letterSpacing: -1.2,
    lineHeight: 40,
    marginTop: 20,
  },
  heroSubtitle: {
    color: "#475569",
    fontSize: 15,
    lineHeight: 24,
    marginTop: 12,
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
    fontSize: 24,
    fontWeight: "800",
  },
  cardSubtitle: {
    color: "#64748B",
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 20,
    marginTop: 8,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    color: "#334155",
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#F8FBFE",
    borderColor: "#C9D8E5",
    borderRadius: 16,
    borderWidth: 1,
    color: "#0F172A",
    fontSize: 15,
    paddingHorizontal: 16,
    paddingVertical: 15,
  },
  loginButton: {
    alignItems: "center",
    backgroundColor: "#0A66C2",
    borderRadius: 999,
    marginTop: 8,
    paddingVertical: 15,
  },
  loginButtonPressed: {
    opacity: 0.92,
    transform: [{ scale: 0.99 }],
  },
  loginButtonDisabled: {
    opacity: 0.7,
  },
  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  joinButton: {
    alignItems: "center",
    borderColor: "#0A66C2",
    borderRadius: 999,
    borderWidth: 1.5,
    marginTop: 12,
    paddingVertical: 14,
  },
  joinButtonText: {
    color: "#0A66C2",
    fontSize: 15,
    fontWeight: "800",
  },
  demoSection: {
    marginTop: 26,
  },
  sectionEyebrow: {
    color: "#0A66C2",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  sectionTitle: {
    color: "#0F172A",
    fontSize: 24,
    fontWeight: "800",
    marginTop: 6,
  },
  sectionSubtitle: {
    color: "#64748B",
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 16,
    marginTop: 8,
  },
  demoCard: {
    backgroundColor: "#FFFFFF",
    borderColor: "#D8E4F0",
    borderRadius: 24,
    borderWidth: 1,
    marginBottom: 14,
    padding: 18,
  },
  demoHeader: {
    alignItems: "center",
    flexDirection: "row",
  },
  avatar: {
    alignItems: "center",
    borderRadius: 20,
    height: 40,
    justifyContent: "center",
    width: 40,
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },
  demoMeta: {
    marginLeft: 12,
  },
  demoName: {
    color: "#0F172A",
    fontSize: 16,
    fontWeight: "800",
  },
  demoRole: {
    color: "#64748B",
    fontSize: 13,
    marginTop: 2,
  },
  demoHeadline: {
    color: "#334155",
    fontSize: 14,
    lineHeight: 21,
    marginTop: 14,
  },
  demoCredential: {
    color: "#475569",
    fontSize: 13,
    marginTop: 8,
  },
  demoActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
  },
  secondaryAction: {
    alignItems: "center",
    borderColor: "#CBD5E1",
    borderRadius: 999,
    borderWidth: 1,
    flex: 1,
    marginRight: 8,
    paddingVertical: 12,
  },
  secondaryActionPressed: {
    backgroundColor: "#F8FAFC",
  },
  secondaryActionText: {
    color: "#334155",
    fontSize: 13,
    fontWeight: "700",
  },
  primaryAction: {
    alignItems: "center",
    backgroundColor: "#E7F3FF",
    borderRadius: 999,
    flex: 1,
    marginLeft: 8,
    paddingVertical: 12,
  },
  primaryActionPressed: {
    opacity: 0.9,
  },
  primaryActionText: {
    color: "#0A66C2",
    fontSize: 13,
    fontWeight: "800",
  },
});
