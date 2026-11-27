
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { newsData } from '../../../data/adminData';

export default function NewsDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const news = newsData.find((item) => item.id === id);

  if (!news) {
    return (
      <View style={styles.container}>
        <Text>Новину не знайдено</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{news.title}</Text>
      <Text style={styles.info}>Категорія: {news.category}</Text>
      <Text style={styles.info}>Статус: {news.status}</Text>
      <Text style={styles.info}>Дата створення: {news.createdAt}</Text>

      <Text style={styles.descriptionTitle}>Текст новини:</Text>
      <Text style={styles.description}>{news.text}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#222222',
  },
  info: {
    fontSize: 15,
    color: '#555555',
    marginBottom: 8,
  },
  descriptionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333333',
  },
});
