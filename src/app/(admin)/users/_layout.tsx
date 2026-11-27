
import { Stack } from 'expo-router';

export default function UsersLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen
        name="filter"
        options={{
          title: 'Фільтри користувачів',
          presentation: 'formSheet',
          headerShown: true,
          sheetAllowedDetents: [0.5, 0.85],
        }}
      />
    </Stack>
  );
}
