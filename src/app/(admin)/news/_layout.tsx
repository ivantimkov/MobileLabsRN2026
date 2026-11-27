
import { Stack } from 'expo-router';

export default function NewsLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="index"
        options={{ title: 'Управління новинами' }}
      />

      <Stack.Screen
        name="[id]"
        options={{ title: 'Перегляд новини' }}
      />

      <Stack.Screen
        name="edit"
        options={{
          title: 'Редагування новини',
          presentation: 'modal',
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="filter"
        options={{
          title: 'Фільтри новин',
          presentation: 'formSheet',
          headerShown: true,
          sheetAllowedDetents: [0.5, 0.85],
        }}
      />
    </Stack>
  );
}
