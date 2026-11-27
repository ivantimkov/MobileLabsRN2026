
import {
  createContext,
  useContext,
  useState,
  useEffect,
} from 'react';
import type { ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ClickerContextType = {
  score: number;
  clicks: number;
  doubleClicks: number;
  longPressed: boolean;
  dragged: boolean;
  swipeRight: boolean;
  swipeLeft: boolean;
  resized: boolean;
  loaded: boolean;
  addSingleTap: () => void;
  addDoubleTap: () => void;
  addLongPress: () => void;
  addSwipeRight: () => void;
  addSwipeLeft: () => void;
  addDrag: () => void;
  addResize: () => void;
  resetProgress: () => Promise<void>;
};

const ClickerContext = createContext<ClickerContextType | undefined>(
  undefined
);

const STORAGE_KEY = '@clicker_progress';

export function ClickerProvider({ children }: { children: ReactNode }) {
  const [score, setScore] = useState(0);
  const [clicks, setClicks] = useState(0);
  const [doubleClicks, setDoubleClicks] = useState(0);

  const [longPressed, setLongPressed] = useState(false);
  const [dragged, setDragged] = useState(false);
  const [swipeRight, setSwipeRight] = useState(false);
  const [swipeLeft, setSwipeLeft] = useState(false);
  const [resized, setResized] = useState(false);

  const [loaded, setLoaded] = useState(false);

  // Завантаження збереженого прогресу
  useEffect(() => {
    const loadProgress = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);

        if (saved) {
          const data = JSON.parse(saved);

          setScore(data.score ?? 0);
          setClicks(data.clicks ?? 0);
          setDoubleClicks(data.doubleClicks ?? 0);
          setLongPressed(data.longPressed ?? false);
          setDragged(data.dragged ?? false);
          setSwipeRight(data.swipeRight ?? false);
          setSwipeLeft(data.swipeLeft ?? false);
          setResized(data.resized ?? false);
        }
      } catch (error) {
        console.log('Помилка завантаження прогресу:', error);
      } finally {
        setLoaded(true);
      }
    };

    loadProgress();
  }, []);

  // Автоматичне збереження прогресу
  useEffect(() => {
    if (!loaded) return;

    const saveProgress = async () => {
      try {
        const data = {
          score,
          clicks,
          doubleClicks,
          longPressed,
          dragged,
          swipeRight,
          swipeLeft,
          resized,
        };

        await AsyncStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(data)
        );
      } catch (error) {
        console.log('Помилка збереження прогресу:', error);
      }
    };

    saveProgress();
  }, [
    loaded,
    score,
    clicks,
    doubleClicks,
    longPressed,
    dragged,
    swipeRight,
    swipeLeft,
    resized,
  ]);

  const addSingleTap = () => {
    setScore(prev => prev + 1);
    setClicks(prev => prev + 1);
  };

  const addDoubleTap = () => {
    setScore(prev => prev + 2);
    setDoubleClicks(prev => prev + 1);
  };

  const addLongPress = () => {
    setScore(prev => prev + 5);
    setLongPressed(true);
  };

  const addSwipeRight = () => {
    setScore(prev => prev + Math.floor(Math.random() * 5) + 1);
    setSwipeRight(true);
  };

  const addSwipeLeft = () => {
    setScore(prev => prev + Math.floor(Math.random() * 5) + 1);
    setSwipeLeft(true);
  };

  const addDrag = () => setDragged(true);

  const addResize = () => {
    setScore(prev => prev + 3);
    setResized(true);
  };

  const resetProgress = async () => {
    setScore(0);
    setClicks(0);
    setDoubleClicks(0);
    setLongPressed(false);
    setDragged(false);
    setSwipeRight(false);
    setSwipeLeft(false);
    setResized(false);

    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.log('Помилка скидання прогресу:', error);
    }
  };

  return (
    <ClickerContext.Provider
      value={{
        score,
        clicks,
        doubleClicks,
        longPressed,
        dragged,
        swipeRight,
        swipeLeft,
        resized,
        loaded,
        addSingleTap,
        addDoubleTap,
        addLongPress,
        addSwipeRight,
        addSwipeLeft,
        addDrag,
        addResize,
        resetProgress,
      }}
    >
      {children}
    </ClickerContext.Provider>
  );
}

export function useClicker() {
  const context = useContext(ClickerContext);

  if (!context) {
    throw new Error('useClicker must be used inside ClickerProvider');
  }

  return context;
}
