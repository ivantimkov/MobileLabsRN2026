
import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import { useClicker } from '../context/ClickerContext';

export default function SettingsScreen() {
  const { resetProgress } = useClicker();

  const handleReset = () => {
    Alert.alert(
      'Скинути прогрес?',
      'Усі очки та виконані завдання будуть видалені.',
      [
        {
          text: 'Скасувати',
          style: 'cancel',
        },
        {
          text: 'Скинути',
          style: 'destructive',
          onPress: resetProgress,
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>НАЛАШТУВАННЯ</Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Загальні налаштування
        </Text>

        <Text style={styles.description}>
          Clicker — застосунок для тренування жестів
          та взаємодії з мобільним інтерфейсом.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Керування прогресом
        </Text>

        <Text style={styles.description}>
          Можна обнулити всі набрані очки та виконані завдання.
        </Text>

        <Pressable
          style={styles.resetButton}
          onPress={handleReset}
        >
          <Text style={styles.resetButtonText}>
            Скинути прогрес
          </Text>
        </Pressable>
      </View>

      <Text style={styles.version}>Clicker App v1.0</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#171A2B',
    padding: 20,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 25,
    marginBottom: 25,
  },
  card: {
    backgroundColor: '#292E46',
    padding: 20,
    borderRadius: 14,
    marginBottom: 20,
  },
  sectionTitle: {
    color: '#FFD166',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  description: {
    color: '#FFFFFF',
    fontSize: 15,
    lineHeight: 23,
  },
  resetButton: {
    backgroundColor: '#D94F5C',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  resetButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  version: {
    color: '#858BA8',
    textAlign: 'center',
    marginTop: 20,
  },
});
