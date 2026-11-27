
import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";

import { router, useFocusEffect } from "expo-router";

import {
  Directory,
  File,
  Paths,
} from "expo-file-system";

import CreateFolderModal from "../components/CreateFolderModal";
import CreateFileModal from "../components/CreateFileModal";

import {
  getFileInfo,
  registerOpenedFile,
} from "../services/fileSystem";

type FileItem = Directory | File;

export default function BrowserScreen() {
  const [currentDirectory, setCurrentDirectory] =
    useState<Directory>(Paths.document);

  const [directoryStack, setDirectoryStack] =
    useState<Directory[]>([]);

  const [items, setItems] = useState<FileItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [folderModalVisible, setFolderModalVisible] =
    useState(false);

  const [fileModalVisible, setFileModalVisible] =
    useState(false);

  // Завантаження вмісту поточної папки
  const loadDirectory = useCallback(() => {
    try {
      setLoading(true);

      const directoryItems = currentDirectory.list();

      setItems(directoryItems);
    } catch (error) {
      console.log("Помилка завантаження папки:", error);

      Alert.alert(
        "Помилка",
        "Не вдалося завантажити папку"
      );
    } finally {
      setLoading(false);
    }
  }, [currentDirectory]);

  // Оновлення списку при поверненні на екран
  useFocusEffect(
    useCallback(() => {
      loadDirectory();
    }, [loadDirectory])
  );

  // Відкриття папки
  const openDirectory = (directory: Directory) => {
    setDirectoryStack((previous) => [
      ...previous,
      currentDirectory,
    ]);

    setCurrentDirectory(directory);
  };

  // Повернення до попередньої папки
  const goBack = () => {
    if (directoryStack.length === 0) {
      return;
    }

    const previousDirectory =
      directoryStack[directoryStack.length - 1];

    setDirectoryStack((previous) =>
      previous.slice(0, -1)
    );

    setCurrentDirectory(previousDirectory);
  };

  // Відкриття файлів і папок
  const handleItemPress = async (item: FileItem) => {
    if (item instanceof Directory) {
      openDirectory(item);
      return;
    }

    if (item instanceof File) {
      if (item.name.toLowerCase().endsWith(".txt")) {
        try {
          // Читаємо вміст файлу
          const content = await item.text();

          // Реєструємо початковий об'єкт File
          const fileId = registerOpenedFile(item);

          console.log("Відкрито файл:", item.name);

          // Переходимо до редактора
          router.push({
            pathname: "/editor",
            params: {
              name: item.name,
              content,
              fileId,
            },
          });
        } catch (error) {
          console.log("Помилка читання:", error);

          Alert.alert(
            "Помилка",
            "Не вдалося прочитати файл"
          );
        }
      } else {
        Alert.alert(
          "Файл",
          "Підтримуються лише файли .txt"
        );
      }
    }
  };

  // Видалення файлу або папки
  const deleteItem = (item: FileItem) => {
    const isDirectory = item instanceof Directory;

    Alert.alert(
      "Підтвердження видалення",
      `Ви дійсно хочете видалити ${
        isDirectory ? "папку" : "файл"
      } "${item.name}"?`,
      [
        {
          text: "Скасувати",
          style: "cancel",
        },
        {
          text: "Видалити",
          style: "destructive",
          onPress: () => {
            try {
              item.delete();

              loadDirectory();

              Alert.alert(
                "Успіх",
                "Елемент успішно видалено"
              );
            } catch (error) {
              console.log("Помилка видалення:", error);

              Alert.alert(
                "Помилка",
                "Не вдалося видалити елемент"
              );
            }
          },
        },
      ]
    );
  };

  // Відображення одного елемента списку
  const renderItem = ({ item }: { item: FileItem }) => {
    const isDirectory = item instanceof Directory;
    const info = getFileInfo(item);

    return (
      <View style={styles.itemContainer}>
        <TouchableOpacity
          style={styles.fileContent}
          onPress={() => handleItemPress(item)}
        >
          <Text style={styles.itemIcon}>
            {isDirectory ? "📁" : "📄"}
          </Text>

          <View style={styles.itemInfo}>
            <Text style={styles.itemName}>
              {item.name}
            </Text>

            <Text style={styles.itemDetails}>
              {info.type}
              {!isDirectory && ` • ${info.size ?? 0} байт`}
            </Text>

            {!isDirectory && (
              <Text style={styles.itemDate}>
                {info.modificationDate}
              </Text>
            )}
          </View>

          {isDirectory && (
            <Text style={styles.arrow}>›</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => deleteItem(item)}
        >
          <Text style={styles.deleteText}>🗑️</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => {
            if (directoryStack.length > 0) {
              goBack();
            } else {
              router.back();
            }
          }}
        >
          <Text style={styles.backButtonText}>
            ‹ Назад
          </Text>
        </TouchableOpacity>

        <Text style={styles.title}>
          Файловий менеджер
        </Text>
      </View>

      <View style={styles.pathContainer}>
        <Text style={styles.pathLabel}>
          Поточна папка:
        </Text>

        <Text style={styles.pathText} numberOfLines={2}>
          {currentDirectory.uri}
        </Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.folderButton}
          onPress={() => setFolderModalVisible(true)}
        >
          <Text style={styles.actionText}>
            + Папка
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.fileButton}
          onPress={() => setFileModalVisible(true)}
        >
          <Text style={styles.actionText}>
            + TXT файл
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>
        Вміст папки
      </Text>

      {loading ? (
        <ActivityIndicator
          size="large"
          color="#2563EB"
          style={styles.loader}
        />
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.uri}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              Папка порожня
            </Text>
          }
        />
      )}

      <CreateFolderModal
        visible={folderModalVisible}
        parentDirectory={currentDirectory}
        onClose={() => setFolderModalVisible(false)}
        onCreated={loadDirectory}
      />

      <CreateFileModal
        visible={fileModalVisible}
        parentDirectory={currentDirectory}
        onClose={() => setFileModalVisible(false)}
        onCreated={loadDirectory}
      />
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

  header: {
    marginBottom: 20,
  },

  backButton: {
    marginBottom: 15,
  },

  backButtonText: {
    color: "#2563EB",
    fontSize: 16,
    fontWeight: "600",
  },

  title: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#1E293B",
  },

  pathContainer: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },

  pathLabel: {
    fontSize: 13,
    color: "#64748B",
    marginBottom: 5,
  },

  pathText: {
    fontSize: 12,
    color: "#334155",
  },

  actions: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 25,
  },

  folderButton: {
    flex: 1,
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  fileButton: {
    flex: 1,
    backgroundColor: "#16A34A",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  actionText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 14,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1E293B",
    marginBottom: 12,
  },

  list: {
    paddingBottom: 20,
  },

  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    marginBottom: 10,
    padding: 12,
  },

  fileContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },

  itemIcon: {
    fontSize: 30,
    marginRight: 12,
  },

  itemInfo: {
    flex: 1,
  },

  itemName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1E293B",
  },

  itemDetails: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 4,
  },

  itemDate: {
    fontSize: 11,
    color: "#94A3B8",
    marginTop: 3,
  },

  arrow: {
    fontSize: 25,
    color: "#94A3B8",
    marginHorizontal: 8,
  },

  deleteButton: {
    padding: 10,
    marginLeft: 5,
  },

  deleteText: {
    fontSize: 19,
  },

  emptyText: {
    textAlign: "center",
    color: "#94A3B8",
    marginTop: 40,
    fontSize: 15,
  },

  loader: {
    marginTop: 40,
  },
});
