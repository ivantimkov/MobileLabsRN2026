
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
import { createFolder } from "../services/fileSystem";

type Props = {
  visible: boolean;
  parentDirectory: Directory;
  onClose: () => void;
  onCreated: () => void;
};

export default function CreateFolderModal({
  visible,
  parentDirectory,
  onClose,
  onCreated,
}: Props) {
  const [name, setName] = useState("");

  const handleCreate = () => {
    const folderName = name.trim();

    if (!folderName) {
      Alert.alert("Помилка", "Введіть назву папки.");
      return;
    }

    try {
      createFolder(parentDirectory, folderName);

      setName("");
      onClose();
      onCreated();

      Alert.alert("Успіх", "Папку створено.");
    } catch (error) {
      console.log(error);
      Alert.alert("Помилка", "Не вдалося створити папку.");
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
          <Text style={styles.title}>Нова папка</Text>

          <TextInput
            style={styles.input}
            placeholder="Введіть назву папки"
            value={name}
            onChangeText={setName}
          />

          <TouchableOpacity
            style={styles.createButton}
            onPress={handleCreate}
          >
            <Text style={styles.buttonText}>Створити</Text>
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
  createButton: {
    backgroundColor: "#2563EB",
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
