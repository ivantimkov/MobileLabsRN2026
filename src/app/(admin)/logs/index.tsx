
import { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  VirtualizedList,
} from 'react-native';
import { useFocusEffect } from 'expo-router';
import { logsData, SystemLog } from '../../../data/adminData';

export default function LogsScreen() {
  const [logs, setLogs] = useState<SystemLog[]>([]);

  useFocusEffect(
    useCallback(() => {
      setLogs([...logsData].reverse());
    }, [])
  );

  const getItemCount = (data: SystemLog[]) => data.length;

  const getItem = (data: SystemLog[], index: number) => data[index];

  const renderItem = ({ item }: { item: SystemLog }) => (
    <View style={styles.card}>
      <Text style={styles.action}>{item.action}</Text>
      <Text style={styles.description}>{item.description}</Text>
      <Text style={styles.date}>{item.date}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Системні логи</Text>

      <VirtualizedList
        data={logs}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        getItemCount={getItemCount}
        getItem={getItem}
        initialNumToRender={10}
        getItemLayout={(_, index) => ({
          length: 105,
          offset: 105 * index,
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
    minHeight: 95,
  },
  action: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  description: {
    fontSize: 14,
    color: '#555555',
  },
  date: {
    fontSize: 12,
    color: '#888888',
    marginTop: 8,
  },
});
