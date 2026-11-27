
import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

import { Directory } from "expo-file-system";
import { createTextFile } from "../services/fileSystem";

type Props = {
  visible: boolean;
  parentDirectory: Directory;
  onClose: () => void;
  onCreated: () => void;
};

export default function CreateFileModal({
  visible,
  parentDirectory,
  onClose,
  onCreated,
}: Props) {
  const [name, setName] = useState("");
  const [content, setContent] = useState("");

  const handleCreate = () => {
    const fileName = name.trim();

    if (!fileName) {
      Alert.alert("Помилка", "Введіть назву файлу.");
      return;
    }

    try {
      createTextFile(parentDirectory, fileName, content);

      setName("");
      setContent("");
      onClose();
      onCreated();

      Alert.alert("Успіх", "Текстовий файл створено.");
    } catch (error) {
      console.log(error);
      Alert.alert("Помилка", "Не вдалося створити файл.");
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>
            Новий текстовий файл
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Назва файлу"
            value={name}
            onChangeText={setName}
          />

          <TextInput
            style={[styles.input, styles.contentInput]}
            placeholder="Початковий вміст файлу"
            value={content}
            onChangeText={setContent}
            multiline
            textAlignVertical="top"
          />

          <TouchableOpacity
            style={styles.createButton}
            onPress={handleCreate}
          >
            <Text style={styles.buttonText}>
              Створити файл
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onClose}>
            <Text style={styles.cancel}>Скасувати</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: 20,
  },
  modal: {
    backgroundColor: "#FFFFFF",
    padding: 22,
    borderRadius: 16,
  },
  title: {
    fontSize: 21,
    fontWeight: "bold",
    marginBottom: 18,
    color: "#1E293B",
  },
  input: {
    backgroundColor: "#F1F5F9",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    padding: 13,
    marginBottom: 15,
    color: "#1E293B",
  },
  contentInput: {
    height: 130,
  },
  createButton: {
    backgroundColor: "#0F766E",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  cancel: {
    color: "#64748B",
    textAlign: "center",
    padding: 8,
  },
});
