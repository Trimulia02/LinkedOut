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

export default function CreatedPost() {
  const navigation = useNavigation();
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [imgUrl, setImgUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCreate = () => {
    if (isSubmitting) {
      return;
    }

    if (!content.trim()) {
      Alert.alert("Missing content", "Please write something first.");
      return;
    }

    setIsSubmitting(true);
    Alert.alert(
      "Post created",
      "Demo only: this is ready to be wired to the server.",
    );
    setIsSubmitting(false);
    navigation.goBack();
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
          <View style={styles.heroBlock}>
            <LinkedOutBrand compact />
            <Text style={styles.heroTitle}>Create post</Text>
            <Text style={styles.heroSubtitle}>
              Demo-only screen aligned with server fields.
            </Text>
          </View>

          <View style={styles.formCard}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Content</Text>
              <TextInput
                multiline
                onChangeText={setContent}
                placeholder="Share your insight"
                placeholderTextColor="#94A3B8"
                style={[styles.input, styles.inputMultiline]}
                value={content}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Tags</Text>
              <TextInput
                autoCapitalize="none"
                onChangeText={setTags}
                placeholder="comma,separated,tags"
                placeholderTextColor="#94A3B8"
                style={styles.input}
                value={tags}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Image URL</Text>
              <TextInput
                autoCapitalize="none"
                onChangeText={setImgUrl}
                placeholder="https://..."
                placeholderTextColor="#94A3B8"
                style={styles.input}
                value={imgUrl}
              />
            </View>

            <Pressable
              onPress={handleCreate}
              style={({ pressed }) => [
                styles.createButton,
                pressed ? styles.createButtonPressed : null,
                isSubmitting ? styles.createButtonDisabled : null,
              ]}
            >
              <Text style={styles.createButtonText}>
                {isSubmitting ? "Creating..." : "Create post"}
              </Text>
            </Pressable>

            <Pressable
              onPress={() => navigation.goBack()}
              style={styles.backLink}
            >
              <Text style={styles.backLinkText}>Back to home</Text>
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
    paddingHorizontal: 18,
    paddingTop: 12,
  },
  heroBlock: {
    marginBottom: 18,
  },
  heroTitle: {
    color: "#0F172A",
    fontSize: 24,
    fontWeight: "800",
    marginTop: 10,
  },
  heroSubtitle: {
    color: "#64748B",
    fontSize: 13,
    marginTop: 6,
  },
  formCard: {
    backgroundColor: "#FFFFFF",
    borderColor: "#D8E4F0",
    borderRadius: 24,
    borderWidth: 1,
    padding: 18,
  },
  inputGroup: {
    marginTop: 14,
  },
  inputLabel: {
    color: "#1E293B",
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#F8FAFC",
    borderColor: "#E2E8F0",
    borderRadius: 14,
    borderWidth: 1,
    color: "#0F172A",
    fontSize: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  inputMultiline: {
    minHeight: 110,
    textAlignVertical: "top",
  },
  createButton: {
    alignItems: "center",
    backgroundColor: "#0A66C2",
    borderRadius: 999,
    marginTop: 18,
    paddingVertical: 14,
  },
  createButtonPressed: {
    opacity: 0.9,
  },
  createButtonDisabled: {
    opacity: 0.6,
  },
  createButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  backLink: {
    alignItems: "center",
    marginTop: 14,
  },
  backLinkText: {
    color: "#0A66C2",
    fontSize: 12,
    fontWeight: "700",
  },
  previewCard: {
    backgroundColor: "#FFFFFF",
    borderColor: "#D8E4F0",
    borderRadius: 18,
    borderWidth: 1,
    marginTop: 16,
    padding: 16,
  },
  previewLabel: {
    color: "#0A66C2",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1,
    marginBottom: 8,
    textTransform: "uppercase",
  },
  previewText: {
    color: "#475569",
    fontSize: 13,
    marginTop: 4,
  },
});
