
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
import { usersData, User, addSystemLog } from '../../../data/adminData';

export default function UsersScreen() {
  const [users, setUsers] = useState<User[]>([...usersData]);

  const { role, status } = useLocalSearchParams<{
    role?: string;
    status?: string;
  }>();

  useFocusEffect(
    useCallback(() => {
      setUsers([...usersData]);
    }, [])
  );

  const filteredUsers = users.filter((user) => {
    const roleMatch = !role || user.role === role;
    const statusMatch = !status || user.status === status;

    return roleMatch && statusMatch;
  });

  const changeStatus = (id: string) => {
    const index = usersData.findIndex((user) => user.id === id);

    if (index === -1) return;

    const newStatus =
      usersData[index].status === 'Активний'
        ? 'Заблокований'
        : 'Активний';

    usersData[index] = {
      ...usersData[index],
      status: newStatus,
    };

    setUsers([...usersData]);

    addSystemLog(
      'Зміна статусу користувача',
      `Для ${usersData[index].name} встановлено статус: ${newStatus}`
    );

    Alert.alert('Успіх', `Статус змінено на: ${newStatus}`);
  };

  const getItemCount = (data: User[]) => data.length;
  const getItem = (data: User[], index: number) => data[index];

  const renderItem = ({ item }: { item: User }) => (
    <View style={styles.card}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.info}>Email: {item.email}</Text>
      <Text style={styles.info}>Роль: {item.role}</Text>
      <Text style={styles.info}>Статус: {item.status}</Text>

      <Pressable
        style={[
          styles.button,
          item.status === 'Активний'
            ? styles.blockButton
            : styles.activateButton,
        ]}
        onPress={() => changeStatus(item.id)}
      >
        <Text style={styles.buttonText}>
          {item.status === 'Активний' ? 'Заблокувати' : 'Розблокувати'}
        </Text>
      </Pressable>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Управління користувачами</Text>

      <Pressable
        style={styles.filterButton}
        onPress={() => router.push('/(admin)/users/filter')}
      >
        <Text style={styles.buttonText}>Фільтри</Text>
      </Pressable>

      <Text style={styles.info}>
        Знайдено користувачів: {filteredUsers.length}
      </Text>

      <VirtualizedList
        data={filteredUsers}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        getItemCount={getItemCount}
        getItem={getItem}
        initialNumToRender={10}
        getItemLayout={(_, index) => ({
          length: 155,
          offset: 155 * index,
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
    minHeight: 145,
  },
  name: {
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  info: {
    fontSize: 14,
    color: '#555555',
    marginBottom: 4,
  },
  button: {
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 10,
  },
  blockButton: {
    backgroundColor: '#c0392b',
  },
  activateButton: {
    backgroundColor: '#27834a',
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
