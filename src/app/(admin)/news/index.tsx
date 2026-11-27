
import { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  VirtualizedList,
  Pressable,
  Alert,
} from 'react-native';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { newsData, News, addSystemLog } from '../../../data/adminData';

export default function NewsScreen() {
  const [news, setNews] = useState<News[]>([]);

  const { category, status } = useLocalSearchParams<{
    category?: string;
    status?: string;
  }>();

  useFocusEffect(
    useCallback(() => {
      setNews([...newsData]);
    }, [])
  );

  const filteredNews = news.filter((item) => {
    const categoryMatch = !category || item.category === category;
    const statusMatch = !status || item.status === status;

    return categoryMatch && statusMatch;
  });

  const deleteNews = (id: string) => {
    Alert.alert(
      'Видалення новини',
      'Ви дійсно хочете видалити цю новину?',
      [
        { text: 'Скасувати', style: 'cancel' },
        {
          text: 'Видалити',
          style: 'destructive',
          onPress: () => {
            const index = newsData.findIndex((item) => item.id === id);

            if (index !== -1) {
              const deletedNews = newsData[index];

              newsData.splice(index, 1);

              addSystemLog(
                'Видалення новини',
                `Видалено новину: ${deletedNews.title}`
              );

              setNews([...newsData]);
            }
          },
        },
      ]
    );
  };

  const getItemCount = (data: News[]) => data.length;
  const getItem = (data: News[], index: number) => data[index];

  const renderItem = ({ item }: { item: News }) => (
    <View style={styles.card}>
      <Pressable
        onPress={() => router.push(`/(admin)/news/${item.id}`)}
      >
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.info}>Категорія: {item.category}</Text>
        <Text style={styles.info}>Статус: {item.status}</Text>
        <Text style={styles.info}>Дата: {item.createdAt}</Text>
      </Pressable>

      <View style={styles.buttons}>
        <Pressable
          style={styles.editButton}
          onPress={() => router.push(`/(admin)/news/edit?id=${item.id}`)}
        >
          <Text style={styles.buttonText}>Редагувати</Text>
        </Pressable>

        <Pressable
          style={styles.deleteButton}
          onPress={() => deleteNews(item.id)}
        >
          <Text style={styles.buttonText}>Видалити</Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Управління новинами</Text>

      <Pressable
        style={styles.addButton}
        onPress={() => router.push('/(admin)/news/edit')}
      >
        <Text style={styles.buttonText}>+ Додати новину</Text>
      </Pressable>

      <Pressable
        style={styles.filterButton}
        onPress={() => router.push('/(admin)/news/filter')}
      >
        <Text style={styles.buttonText}>Фільтри</Text>
      </Pressable>

      <Text style={styles.info}>
        Знайдено новин: {filteredNews.length}
      </Text>

      <VirtualizedList
        data={filteredNews}
        initialNumToRender={10}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        getItemCount={getItemCount}
        getItem={getItem}
        getItemLayout={(_, index) => ({
          length: 190,
          offset: 190 * index,
          index,
        })}
        windowSize={5}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#f5f5f5',
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#222222',
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#dddddd',
    minHeight: 180,
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#222222',
  },
  info: {
    fontSize: 14,
    color: '#555555',
    marginBottom: 4,
  },
  buttons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },
  editButton: {
    backgroundColor: '#3559a2',
    padding: 10,
    borderRadius: 5,
  },
  deleteButton: {
    backgroundColor: '#c0392b',
    padding: 10,
    borderRadius: 5,
  },
  addButton: {
    backgroundColor: '#27834a',
    padding: 13,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 10,
  },
  filterButton: {
    backgroundColor: '#3559a2',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
});
