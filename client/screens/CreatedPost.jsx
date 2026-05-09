import { useContext, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { AuthContext } from "../contexts/authContext";
import { COLORS } from "../constants/theme";
import AppAvatar from "../components/AppAvatar";

const CREATED_POST = gql`
  mutation CreatedPost($content: String, $tags: [String], $imgUrl: String) {
    createdPost(content: $content, tags: $tags, imgUrl: $imgUrl) {
      id
      content
      tags
      imgUrl
      authorId
      createdAt
      updatedAt
    }
  }
`;

export default function CreatedPost() {
  const navigation = useNavigation();
  const { activeUser } = useContext(AuthContext);
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [imgUrl, setImgUrl] = useState("");
  const [createdPost, { loading }] = useMutation(CREATED_POST, {
    refetchQueries: ["GetPosts"],
  });

  const handleCreate = async () => {
    if (!content.trim()) {
      Alert.alert("Content is required");
      return;
    }

    const tagList = tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

    try {
      await createdPost({
        variables: {
          content: content.trim(),
          tags: tagList,
          imgUrl: imgUrl.trim() || null,
        },
      });

      navigation.goBack();
    } catch (error) {
      Alert.alert("Create post failed", error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.contentContainer}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>

        <View style={styles.card}>
          <View style={styles.userRow}>
            <AppAvatar size={48} user={activeUser} />
            <View style={{ marginLeft: 10 }}>
              <Text style={styles.name}>{activeUser?.name}</Text>
              <Text style={styles.smallText}>Create post</Text>
            </View>
          </View>

          <TextInput
            multiline
            onChangeText={setContent}
            placeholder="What do you want to talk about?"
            placeholderTextColor={COLORS.textSoft}
            style={styles.inputLarge}
            value={content}
          />
          <Text style={styles.inputLabel}>Tags (comma separated)</Text>
          <TextInput
            autoCapitalize="none"
            onChangeText={setTags}
            placeholder="e.g. reactnative, graphql"
            placeholderTextColor={COLORS.textSoft}
            style={styles.input}
            value={tags}
          />
          <Text style={styles.inputLabel}>Image URL (optional)</Text>
          <TextInput
            autoCapitalize="none"
            keyboardType="url"
            onChangeText={setImgUrl}
            placeholder="https://example.com/image.jpg"
            placeholderTextColor={COLORS.textSoft}
            style={styles.input}
            value={imgUrl}
          />

          <Pressable
            disabled={loading}
            onPress={handleCreate}
            style={[styles.primaryButton, loading ? styles.primaryButtonDisabled : null]}
          >
            <Text style={styles.primaryButtonText}>
              {loading ? "Posting..." : "Post"}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    flex: 1,
  },
  contentContainer: {
    padding: 10,
  },
  backButton: {
    marginBottom: 10,
  },
  backText: {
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
  userRow: {
    alignItems: "center",
    flexDirection: "row",
    marginBottom: 16,
  },
  name: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "700",
  },
  smallText: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  inputLarge: {
    borderColor: COLORS.borderStrong,
    borderRadius: 10,
    borderWidth: 1,
    color: COLORS.text,
    minHeight: 120,
    padding: 12,
    textAlignVertical: "top",
  },
  inputLabel: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 6,
    marginTop: 14,
  },
  input: {
    borderColor: COLORS.borderStrong,
    borderRadius: 10,
    borderWidth: 1,
    color: COLORS.text,
    padding: 12,
  },
  primaryButton: {
    alignItems: "center",
    backgroundColor: COLORS.brand,
    borderRadius: 20,
    marginTop: 16,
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
});
