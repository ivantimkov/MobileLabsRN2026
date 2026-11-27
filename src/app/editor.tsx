
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";

import { useLocalSearchParams, router } from "expo-router";

import { saveOpenedFile } from "../services/fileSystem";

export default function EditorScreen() {
  const {
    name,
    content: initialContent,
    fileId,
  } = useLocalSearchParams<{
    name: string;
    content: string;
    fileId: string;
  }>();

  const [content, setContent] = useState(
    typeof initialContent === "string" ? initialContent : ""
  );

  const [saving, setSaving] = useState(false);

  // Збереження змін у файлі
  const saveFile = () => {
    if (typeof fileId !== "string" || !fileId) {
      Alert.alert(
        "Помилка",
        "Не вдалося визначити файл для збереження"
      );
      return;
    }

    try {
      setSaving(true);

      const savedName = saveOpenedFile(fileId, content);

      console.log("Файл збережено:", savedName);

      Alert.alert(
        "Успіх",
        "Зміни успішно збережено",
        [
          {
            text: "OK",
            onPress: () => router.back(),
          },
        ]
      );
    } catch (error) {
      console.log("Помилка збереження:", error);

      Alert.alert(
        "Помилка",
        "Не вдалося зберегти файл"
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {name || "Текстовий файл"}
      </Text>

      <Text style={styles.subtitle}>
        Редагування текстового файлу
      </Text>

      <TextInput
        style={styles.input}
        value={content}
        onChangeText={setContent}
        multiline
        textAlignVertical="top"
        placeholder="Вміст файлу..."
        editable={!saving}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={saveFile}
        disabled={saving}
      >
        {saving ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>
            Зберегти зміни
          </Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
        disabled={saving}
      >
        <Text style={styles.backText}>
          Назад
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6FA",
    padding: 20,
    paddingTop: 55,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#1E293B",
  },

  subtitle: {
    fontSize: 14,
    color: "#64748B",
    marginBottom: 20,
  },

  input: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    textAlignVertical: "top",
    marginBottom: 20,
    color: "#1E293B",
  },

  button: {
    backgroundColor: "#2563EB",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  backButton: {
    padding: 14,
    alignItems: "center",
  },

  backText: {
    color: "#2563EB",
    fontWeight: "600",
  },
});
