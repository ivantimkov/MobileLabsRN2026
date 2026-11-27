
import { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Animated,
  ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useClicker } from '../context/ClickerContext';

export default function HomeScreen() {
  const {
    score,
    clicks,
    doubleClicks,
    addSingleTap,
    addDoubleTap,
    addLongPress,
    addSwipeRight,
    addSwipeLeft,
    addDrag,
    addResize,
  } = useClicker();

  const [scale, setScale] = useState(1);
  const pan = useRef(new Animated.ValueXY()).current;

  const progress = Math.min(score / 100, 1);
  const level = Math.floor(score / 100) + 1;

  const singleTap = Gesture.Tap()
    .numberOfTaps(1)
    .maxDuration(250)
    .runOnJS(true)
    .onEnd(() => addSingleTap());

  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .runOnJS(true)
    .onEnd(() => addDoubleTap());

  const longPress = Gesture.LongPress()
    .minDuration(3000)
    .runOnJS(true)
    .onStart(() => addLongPress());

  const tapGesture = Gesture.Exclusive(
    longPress,
    doubleTap,
    singleTap
  );

  const panGesture = Gesture.Pan()
    .runOnJS(true)
    .onUpdate(event => {
      pan.setValue({
        x: event.translationX,
        y: event.translationY,
      });
    })
    .onEnd(event => {
      if (
        Math.abs(event.translationX) > 10 ||
        Math.abs(event.translationY) > 10
      ) {
        addDrag();
      }
    });

  const flingRight = Gesture.Fling()
    .direction(1)
    .runOnJS(true)
    .onEnd(() => addSwipeRight());

  const flingLeft = Gesture.Fling()
    .direction(2)
    .runOnJS(true)
    .onEnd(() => addSwipeLeft());

  const pinchGesture = Gesture.Pinch()
    .runOnJS(true)
    .onUpdate(event => {
      setScale(Math.min(2, Math.max(0.5, event.scale)));
    })
    .onEnd(() => addResize());

  const allGestures = Gesture.Simultaneous(
    tapGesture,
    panGesture,
    flingRight,
    flingLeft,
    pinchGesture
  );

  const resetObject = () => {
    pan.setValue({ x: 0, y: 0 });
    setScale(1);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>CLICKER</Text>
      <Text style={styles.description}>
        Тренуй жести та заробляй очки!
      </Text>

      <View style={styles.levelCard}>
        <View style={styles.levelHeader}>
          <Text style={styles.levelText}>РІВЕНЬ {level}</Text>
          <Text style={styles.levelScore}>{score} / {level * 100}</Text>
        </View>

        <View style={styles.progressBackground}>
          <View
            style={[
              styles.progressFill,
              { width: `${progress * 100}%` },
            ]}
          />
        </View>

        <Text style={styles.progressText}>
          {score >= 100
            ? '🎉 Вітаємо! Досягнуто 100 очок!'
            : `Залишилось ${100 - score} очок до першої цілі`}
        </Text>
      </View>

      <View style={styles.scoreCard}>
        <Text style={styles.scoreLabel}>ТВОЇ ОЧКИ</Text>
        <Text style={styles.score}>{score}</Text>
        <Text style={styles.scoreSubtitle}>Продовжуй грати!</Text>
      </View>

      <Text style={styles.sectionTitle}>Інтерактивний об'єкт</Text>

      <GestureDetector gesture={allGestures}>
        <Animated.View
          style={[
            styles.clickButton,
            {
              transform: [
                ...pan.getTranslateTransform(),
                { scale },
              ],
            },
          ]}
        >
          <Text style={styles.buttonEmoji}>👆</Text>
          <Text style={styles.buttonText}>НАТИСНИ МЕНЕ</Text>
        </Animated.View>
      </GestureDetector>

      <Pressable style={styles.resetButton} onPress={resetObject}>
        <Text style={styles.resetButtonText}>
          ↩ Повернути об'єкт
        </Text>
      </Pressable>

      <Text style={styles.sectionTitle}>Твоя статистика</Text>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statEmoji}>👆</Text>
          <Text style={styles.statValue}>{clicks}</Text>
          <Text style={styles.statLabel}>Одинарні тапи</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statEmoji}>⚡</Text>
          <Text style={styles.statValue}>{doubleClicks}</Text>
          <Text style={styles.statLabel}>Подвійні тапи</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statEmoji}>📏</Text>
          <Text style={styles.statValue}>
            {Math.round(scale * 100)}%
          </Text>
          <Text style={styles.statLabel}>Розмір об'єкта</Text>
        </View>
      </View>

      <Pressable
        style={styles.menuButton}
        onPress={() => router.push('/tasks')}
      >
        <Text style={styles.menuButtonText}>📋 Мої завдання</Text>
        <Text style={styles.menuArrow}>›</Text>
      </Pressable>

      <Pressable
        style={styles.menuButton}
        onPress={() => router.push('/settings')}
      >
        <Text style={styles.menuButtonText}>⚙ Налаштування</Text>
        <Text style={styles.menuArrow}>›</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#171A2B',
  },
  content: {
    padding: 20,
    paddingBottom: 50,
    alignItems: 'center',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 15,
  },
  description: {
    color: '#A5A9C5',
    fontSize: 15,
    marginBottom: 20,
  },
  levelCard: {
    width: '100%',
    backgroundColor: '#292E46',
    padding: 18,
    borderRadius: 16,
    marginBottom: 15,
  },
  levelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  levelText: {
    color: '#FFD166',
    fontWeight: 'bold',
    fontSize: 16,
  },
  levelScore: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  progressBackground: {
    height: 12,
    backgroundColor: '#171A2B',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#39C98A',
    borderRadius: 10,
  },
  progressText: {
    color: '#A5A9C5',
    fontSize: 13,
    marginTop: 10,
  },
  scoreCard: {
    width: '100%',
    backgroundColor: '#343953',
    borderRadius: 18,
    alignItems: 'center',
    padding: 20,
    marginBottom: 20,
  },
  scoreLabel: {
    color: '#A5A9C5',
    fontSize: 14,
    fontWeight: 'bold',
  },
  score: {
    color: '#FFD166',
    fontSize: 65,
    fontWeight: 'bold',
  },
  scoreSubtitle: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
    alignSelf: 'flex-start',
    marginBottom: 15,
    marginTop: 5,
  },
  clickButton: {
    backgroundColor: '#6C63FF',
    width: 190,
    height: 190,
    borderRadius: 95,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 15,
    elevation: 8,
  },
  buttonEmoji: {
    fontSize: 35,
    marginBottom: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  resetButton: {
    backgroundColor: '#343953',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 20,
  },
  resetButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  statsContainer: {
    width: '100%',
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#292E46',
    borderRadius: 14,
    padding: 12,
    alignItems: 'center',
  },
  statEmoji: {
    fontSize: 23,
  },
  statValue: {
    color: '#FFD166',
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 5,
  },
  statLabel: {
    color: '#FFFFFF',
    fontSize: 11,
    textAlign: 'center',
  },
  menuButton: {
    width: '100%',
    backgroundColor: '#292E46',
    padding: 17,
    borderRadius: 13,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  menuButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  menuArrow: {
    color: '#FFD166',
    fontSize: 25,
  },
});
