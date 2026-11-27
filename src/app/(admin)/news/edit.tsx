
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  ScrollView,
  Alert,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import {
  newsData,
  News,
  NewsStatus,
  addSystemLog,
} from '../../../data/adminData';

export default function EditNewsScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();

  const existingNews = newsData.find((item) => item.id === id);

  const [title, setTitle] = useState(existingNews?.title || '');
  const [category, setCategory] = useState(existingNews?.category || '');
  const [status, setStatus] = useState<NewsStatus>(
    existingNews?.status || 'Чернетка'
  );
  const [image, setImage] = useState(existingNews?.image || '');
  const [text, setText] = useState(existingNews?.text || '');

  const saveNews = () => {
    if (!title.trim() || !category.trim() || !text.trim()) {
      Alert.alert('Помилка', 'Заповніть назву, категорію та текст новини');
      return;
    }

    if (existingNews) {
      const index = newsData.findIndex((item) => item.id === id);

      newsData[index] = {
        ...existingNews,
        title,
        category,
        status,
        image,
        text,
      };

      addSystemLog(
        'Редагування новини',
        `Відредаговано новину: ${title}`
      );
    } else {
      const newNews: News = {
        id: String(Date.now()),
        title,
        category,
        status,
        image,
        text,
        createdAt: new Date().toISOString().slice(0, 10),
      };

      newsData.unshift(newNews);

      addSystemLog(
        'Створення новини',
        `Створено новину: ${title}`
      );
    }

    router.back();
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Назва новини</Text>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        placeholder="Введіть назву"
      />

      <Text style={styles.label}>Категорія</Text>
      <TextInput
        style={styles.input}
        value={category}
        onChangeText={setCategory}
        placeholder="Введіть категорію"
      />

      <Text style={styles.label}>Статус</Text>
      <View style={styles.statusContainer}>
        {(['Опубліковано', 'Чернетка', 'На перевірці'] as NewsStatus[]).map(
          (item) => (
            <Pressable
              key={item}
              style={[
                styles.statusButton,
                status === item && styles.selectedStatus,
              ]}
              onPress={() => setStatus(item)}
            >
              <Text
                style={[
                  styles.statusText,
                  status === item && styles.selectedStatusText,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          )
        )}
      </View>

      <Text style={styles.label}>Посилання на зображення</Text>
      <TextInput
        style={styles.input}
        value={image}
        onChangeText={setImage}
        placeholder="https://..."
      />

      <Text style={styles.label}>Текст новини</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        value={text}
        onChangeText={setText}
        placeholder="Введіть текст новини"
        multiline
      />

      <Pressable style={styles.saveButton} onPress={saveNews}>
        <Text style={styles.saveText}>Зберегти новину</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#ffffff',
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 7,
    marginTop: 12,
    color: '#333333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 6,
    padding: 12,
    fontSize: 15,
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  statusContainer: {
    gap: 8,
  },
  statusButton: {
    padding: 10,
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 6,
  },
  selectedStatus: {
    backgroundColor: '#3559a2',
    borderColor: '#3559a2',
  },
  statusText: {
    color: '#333333',
  },
  selectedStatusText: {
    color: '#ffffff',
  },
  saveButton: {
    backgroundColor: '#3559a2',
    padding: 15,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  saveText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
