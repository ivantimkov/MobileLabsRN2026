
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Drawer } from 'expo-router/drawer';
import { Redirect, router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
import { addSystemLog } from '../../data/adminData';

function AdminDrawerContent() {
  const { logout } = useAuth();

  const menuItems = [
    { title: 'Дашборд', route: '/(admin)' },
    { title: 'Новини', route: '/(admin)/news' },
    { title: 'Користувачі', route: '/(admin)/users' },
    { title: 'Системні логи', route: '/(admin)/logs' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.profile}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>А</Text>
          </View>
          <Text style={styles.name}>Адміністратор</Text>
          <Text style={styles.email}>admin@gmail.com</Text>
        </View>

        {menuItems.map((item) => (
          <Pressable
            key={item.title}
            style={styles.menuItem}
            onPress={() => router.navigate(item.route as any)}
          >
            <Text style={styles.menuText}>{item.title}</Text>
          </Pressable>
        ))}

        <View style={styles.bottom}>
          <Pressable
            style={styles.logout}
           onPress={() => {
             addSystemLog(
               'Вихід із системи',
               'Адміністратор вийшов із системи'
             );

             logout();
             router.replace('/login');
           }}
          >
            <Text style={styles.logoutText}>Вийти</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

export default function AdminLayout() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Redirect href="/login" />;
  }

  return (
    <Drawer
      drawerContent={(props) => <AdminDrawerContent />}
      screenOptions={{
        headerTitle: 'Панель адміністратора',
        headerStyle: { backgroundColor: '#ffffff' },
        headerTintColor: '#222222',
      }}
    >
      <Drawer.Screen name="index" options={{ title: 'Дашборд' }} />
      <Drawer.Screen name="news" options={{ title: 'Новини' }} />
      <Drawer.Screen name="users" options={{ title: 'Користувачі' }} />
      <Drawer.Screen name="logs" options={{ title: 'Системні логи' }} />
    </Drawer>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  container: {
    flex: 1,
    padding: 16,
  },
  profile: {
    alignItems: 'center',
    paddingVertical: 25,
    borderBottomWidth: 1,
    borderBottomColor: '#dddddd',
    marginBottom: 15,
  },
  avatar: {
    width: 65,
    height: 65,
    borderRadius: 33,
    backgroundColor: '#dce6f7',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  avatarText: {
    fontSize: 26,
    color: '#3559a2',
    fontWeight: 'bold',
  },
  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#222222',
  },
  email: {
    fontSize: 13,
    color: '#777777',
    marginTop: 4,
  },
  menuItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eeeeee',
  },
  menuText: {
    fontSize: 16,
    color: '#333333',
  },
  bottom: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  logout: {
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#dddddd',
  },
  logoutText: {
    color: '#c0392b',
    fontSize: 16,
  },
});
