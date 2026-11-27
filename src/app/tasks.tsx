
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useClicker } from '../context/ClickerContext';

export default function TasksScreen() {
  const {
    score,
    clicks,
    doubleClicks,
    longPressed,
    dragged,
    swipeRight,
    swipeLeft,
    resized,
  } = useClicker();

  const tasks = [
    {
      title: 'Зробити 10 одинарних кліків',
      done: clicks >= 10,
      progress: `${Math.min(clicks, 10)}/10`,
    },
    {
      title: 'Зробити 5 подвійних тапів',
      done: doubleClicks >= 5,
      progress: `${Math.min(doubleClicks, 5)}/5`,
    },
    {
      title: 'Утримувати об’єкт 3 секунди',
      done: longPressed,
    },
    {
      title: 'Перетягнути об’єкт',
      done: dragged,
    },
    {
      title: 'Зробити свайп вправо та вліво',
      done: swipeRight && swipeLeft,
    },
    {
      title: 'Змінити розмір об’єкта',
      done: resized,
    },
    {
      title: 'Набрати 100 очок',
      done: score >= 100,
      progress: `${Math.min(score, 100)}/100`,
    },
    {
      title: 'Виконати комбінацію: подвійний тап і свайп',
      done:
        doubleClicks >= 1 && (swipeRight || swipeLeft),
    },
  ];

  const completed = tasks.filter(task => task.done).length;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>МОЇ ЗАВДАННЯ</Text>

      <Text style={styles.summary}>
        Виконано: {completed} із {tasks.length}
      </Text>

      {tasks.map((task, index) => (
        <View
          key={index}
          style={[
            styles.taskCard,
            task.done && styles.completedCard,
          ]}
        >
          <View style={styles.taskInfo}>
            <Text style={styles.taskNumber}>
              Завдання {index + 1}
            </Text>

            <Text style={styles.taskTitle}>
              {task.title}
            </Text>

            {task.progress && (
              <Text style={styles.progress}>
                Прогрес: {task.progress}
              </Text>
            )}
          </View>

          <Text
            style={[
              styles.status,
              task.done ? styles.done : styles.pending,
            ]}
          >
            {task.done ? '✓' : '○'}
          </Text>
        </View>
      ))}
    </ScrollView>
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
    marginTop: 20,
    marginBottom: 15,
  },
  summary: {
    color: '#FFD166',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
  },
  taskCard: {
    backgroundColor: '#292E46',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  completedCard: {
    borderWidth: 1,
    borderColor: '#39C98A',
  },
  taskInfo: {
    flex: 1,
    paddingRight: 10,
  },
  taskNumber: {
    color: '#A5A9C5',
    fontSize: 12,
    marginBottom: 5,
  },
  taskTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  progress: {
    color: '#FFD166',
    fontSize: 13,
    marginTop: 6,
  },
  status: {
    fontSize: 27,
    fontWeight: 'bold',
  },
  done: {
    color: '#39C98A',
  },
  pending: {
    color: '#858BA8',
  },
});
