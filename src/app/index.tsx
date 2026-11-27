
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { router } from "expo-router";
import { Paths } from "expo-file-system";

export default function HomeScreen() {
  const totalSpace = Paths.totalDiskSpace;
  const freeSpace = Paths.availableDiskSpace;
  const usedSpace = totalSpace - freeSpace;

  const formatSize = (bytes: number) => {
    if (!bytes || bytes < 0) return "0 Б";

    const units = ["Б", "КБ", "МБ", "ГБ", "ТБ"];
    const index = Math.min(
      Math.floor(Math.log(bytes) / Math.log(1024)),
      units.length - 1
    );

    return (
      (bytes / Math.pow(1024, index)).toFixed(2) +
      " " +
      units[index]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Файловий менеджер</Text>

      <Text style={styles.subtitle}>
        Керування локальними файлами та папками
      </Text>

      <View style={styles.storageContainer}>
        <Text style={styles.sectionTitle}>
          Пам'ять пристрою
        </Text>

        <View style={styles.storageCard}>
          <Text style={styles.label}>Загальний обсяг</Text>
          <Text style={styles.value}>
            {formatSize(totalSpace)}
          </Text>
        </View>

        <View style={styles.storageCard}>
          <Text style={styles.label}>Вільний простір</Text>
          <Text style={styles.value}>
            {formatSize(freeSpace)}
          </Text>
        </View>

        <View style={styles.storageCard}>
          <Text style={styles.label}>Зайнятий простір</Text>
          <Text style={styles.value}>
            {formatSize(usedSpace)}
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/browser")}
      >
        <Text style={styles.buttonText}>
          Відкрити файловий менеджер →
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
    paddingTop: 65,
  },
  title: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#1E293B",
  },
  subtitle: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 8,
    marginBottom: 30,
  },
  storageContainer: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 16,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#1E293B",
    marginBottom: 15,
  },
  storageCard: {
    backgroundColor: "#EFF6FF",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  label: {
    color: "#64748B",
    fontSize: 13,
  },
  value: {
    color: "#2563EB",
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 5,
  },
  button: {
    backgroundColor: "#2563EB",
    padding: 17,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 15,
  },
});
