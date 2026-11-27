
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ClickerProvider } from '../context/ClickerContext';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ClickerProvider>
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: '#20243A' },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: { fontWeight: 'bold' },
          }}
        />
      </ClickerProvider>
    </GestureHandlerRootView>
  );
}
