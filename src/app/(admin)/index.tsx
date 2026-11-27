
import { useState, useCallback } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { newsData, usersData, logsData } from '../../data/adminData';

export default function DashboardScreen() {
  const [stats, setStats] = useState({
    news: 0,
    users: 0,
    logs: 0,
  });

  useFocusEffect(
    useCallback(() => {
      setStats({
        news: newsData.length,
        users: usersData.length,
        logs: logsData.length,
      });
    }, [])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Дашборд</Text>
      <Text style={styles.subtitle}>Загальна статистика порталу</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Кількість новин</Text>
        <Text style={styles.number}>{stats.news}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Кількість користувачів</Text>
        <Text style={styles.number}>{stats.users}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Кількість системних логів</Text>
        <Text style={styles.number}>{stats.logs}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222222',
  },
  subtitle: {
    fontSize: 15,
    color: '#666666',
    marginTop: 5,
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#dddddd',
  },
  cardTitle: {
    fontSize: 15,
    color: '#555555',
  },
  number: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#3559a2',
    marginTop: 10,
  },
});
