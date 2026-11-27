
import { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';

export default function UsersFilterScreen() {
  const [role, setRole] = useState('Усі');
  const [status, setStatus] = useState('Усі');

  const roles = ['Усі', 'Адміністратор', 'Користувач'];
  const statuses = ['Усі', 'Активний', 'Заблокований'];

  const selectOption = (
    options: string[],
    selected: string,
    setSelected: (value: string) => void
  ) => (
    <View style={styles.options}>
      {options.map((item) => (
        <Pressable
          key={item}
          style={[
            styles.option,
            selected === item && styles.selectedOption,
          ]}
          onPress={() => setSelected(item)}
        >
          <Text
            style={
              selected === item
                ? styles.selectedText
                : styles.optionText
            }
          >
            {item}
          </Text>
        </Pressable>
      ))}
    </View>
  );

  const applyFilters = () => {
    router.dismiss();

    router.replace({
      pathname: '/(admin)/users',
      params: {
        role: role === 'Усі' ? '' : role,
        status: status === 'Усі' ? '' : status,
      },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Роль користувача</Text>

      {selectOption(roles, role, setRole)}

      <Text style={styles.title}>Статус користувача</Text>

      {selectOption(statuses, status, setStatus)}

      <Pressable style={styles.button} onPress={applyFilters}>
        <Text style={styles.buttonText}>Застосувати фільтри</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    marginTop: 15,
  },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  option: {
    padding: 10,
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 6,
  },
  selectedOption: {
    backgroundColor: '#3559a2',
    borderColor: '#3559a2',
  },
  optionText: {
    color: '#333333',
  },
  selectedText: {
    color: '#ffffff',
  },
  button: {
    backgroundColor: '#3559a2',
    padding: 15,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 30,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
});
