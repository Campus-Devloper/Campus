import { NavigationContainer, createNavigationContainerRef } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, Image } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import BoardDetail from './BoardDetail';
import CanvasBoard from './CanvasBoard';
import { BoardsProvider } from './boardsContext';
import Chat from './Chat';
import ChatRoom from './ChatRoom';
import News from './News';
import Rating from './Rating';

const Stack = createNativeStackNavigator();
const navigationRef = createNavigationContainerRef();

const TABS = [
  { route: 'Home',        label: 'Hjem' },
  { route: 'CanvasBoard', label: 'Opslagstavle' },
  { route: 'Rating',      label: 'Bedømmelse' },
  { route: 'Chat',        label: 'Chat' },
  { route: 'News',        label: 'Nyheder' },
];

const MAIN_ROUTES = new Set(TABS.map(t => t.route));

function TopBar({ activeRoute }) {
  const insets = useSafeAreaInsets();

  if (!MAIN_ROUTES.has(activeRoute)) return null;

  return (
    <View style={[topBarStyles.bar, { paddingTop: insets.top }]}>
      <Image
        source={require('../assets/campus-logo.jpg')}
        style={topBarStyles.logo}
        resizeMode='contain'
        accessibilityLabel='Campus logo'
      />
    </View>
  );
}

function BottomNavBar({ activeRoute }) {
  const insets = useSafeAreaInsets();

  if (!MAIN_ROUTES.has(activeRoute)) return null;

  return (
    <View style={[bottomNavStyles.bar, { paddingBottom: insets.bottom }]}>
      {TABS.map(({ route, label }) => {
        const isActive = route === activeRoute;
        const c = isActive ? '#2563eb' : '#6b7280';
        return (
          <Pressable
            key={route}
            accessibilityRole='button'
            accessibilityState={{ selected: isActive }}
            onPress={() => navigationRef.isReady() && navigationRef.navigate(route)}
            style={bottomNavStyles.tab}
          >
            <TabIcon route={route} color={c} />
            <Text style={[bottomNavStyles.label, isActive && bottomNavStyles.labelActive]}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function TabIcon({ route, color: c }) {
  switch (route) {
    case 'Home':
      return (
        <View style={{ alignItems: 'center' }}>
          <View style={[ikon.houseRoof, { borderBottomColor: c }]} />
          <View style={[ikon.houseBody, { backgroundColor: c }]} />
        </View>
      );
    case 'CanvasBoard':
      return (
        <View style={[ikon.board, { borderColor: c }]}>
          <View style={[ikon.line, { backgroundColor: c }]} />
          <View style={[ikon.line, { backgroundColor: c, width: '55%' }]} />
        </View>
      );
    case 'Rating':
      return <Text style={[ikon.star, { color: c }]}>★</Text>;
    case 'Chat':
      return (
        <View style={{ alignItems: 'center' }}>
          <View style={[ikon.chatBubble, { backgroundColor: c }]} />
          <View style={[ikon.chatTail, { borderTopColor: c }]} />
        </View>
      );
    case 'News':
      return (
        <View style={[ikon.newspaper, { borderColor: c }]}>
          <View style={[ikon.line, { backgroundColor: c }]} />
          <View style={[ikon.line, { backgroundColor: c }]} />
          <View style={[ikon.line, { backgroundColor: c }]} />
        </View>
      );
    default:
      return null;
  }
}

function BackHeader({ navigation, title }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[subHeaderStyles.bar, { paddingTop: insets.top }]}>
      <Pressable onPress={() => navigation.goBack()} style={subHeaderStyles.back}>
        <Text style={subHeaderStyles.backText}>← Tilbage</Text>
      </Pressable>
      <Text style={subHeaderStyles.title}>{title}</Text>
    </View>
  );
}

function InfoRow({ label, value, last }) {
  return (
    <View style={[profileStyles.row, last && profileStyles.rowLast]}>
      <Text style={profileStyles.rowLabel}>{label}</Text>
      <Text style={profileStyles.rowValue}>{value}</Text>
    </View>
  );
}

function Home() {
  return (
    <ScrollView
      style={profileStyles.container}
      contentContainerStyle={profileStyles.content}
    >
      <View style={profileStyles.headerSection}>
        <View style={profileStyles.avatarContainer}>
          <View style={profileStyles.silhouetteHead} />
          <View style={profileStyles.silhouetteBody} />
        </View>
        <Text style={profileStyles.name}>Yacqub Dirir</Text>
        <View style={profileStyles.badgeRow}>
          <View style={profileStyles.badge}>
            <Text style={profileStyles.badgeText}>Datamatiker</Text>
          </View>
          <View style={profileStyles.badge}>
            <Text style={profileStyles.badgeText}>4. semester</Text>
          </View>
        </View>
      </View>

      <Text style={profileStyles.sectionTitle}>Kontaktoplysninger</Text>
      <View style={profileStyles.card}>
        <InfoRow label="Email" value="Yadi0001@stud.ek.dk" />
        <InfoRow label="Telefon" value="20 80 79 93" last />
      </View>

      <Text style={profileStyles.sectionTitle}>Uddannelse</Text>
      <View style={profileStyles.card}>
        <InfoRow label="Institution" value="Erhvervsakademiet København" />
        <InfoRow label="Uddannelse" value="Datamatiker" />
        <InfoRow label="Semester" value="4. semester" last />
      </View>
    </ScrollView>
  );
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState('Home');

  return (
    <SafeAreaProvider>
      <BoardsProvider>
        <NavigationContainer
          ref={navigationRef}
          onStateChange={() => {
            const route = navigationRef.getCurrentRoute()?.name;
            if (route) setActiveRoute(route);
          }}
        >
          <View style={{ flex: 1 }}>
            <TopBar activeRoute={activeRoute} />
            <Stack.Navigator
              initialRouteName='Home'
              screenOptions={{
                headerShown: false,
                gestureEnabled: false,
                animation: 'none',
              }}
            >
              <Stack.Screen name='Home' component={Home} />
              <Stack.Screen name='CanvasBoard' component={CanvasBoard} />
              <Stack.Screen name='Rating' component={Rating} />
              <Stack.Screen name='Chat' component={Chat} />
              <Stack.Screen
                name='ChatRoom'
                component={ChatRoom}
                options={({ route, navigation }) => ({
                  headerShown: true,
                  header: () => <BackHeader navigation={navigation} title={route.params?.roomName} />,
                })}
              />
              <Stack.Screen name='News' component={News} />
              <Stack.Screen
                name='BoardDetail'
                component={BoardDetail}
                options={({ route, navigation }) => ({
                  headerShown: true,
                  header: () => (
                    <BackHeader navigation={navigation} title={route.params?.boardTitle ?? ''} />
                  ),
                })}
              />
            </Stack.Navigator>
            <BottomNavBar activeRoute={activeRoute} />
          </View>
        </NavigationContainer>
      </BoardsProvider>
    </SafeAreaProvider>
  );
}

const topBarStyles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#dddddd',
    paddingHorizontal: 14,
    minHeight: 48,
  },
  logo: {
    width: 40,
    height: 40,
  },
});

const bottomNavStyles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#dddddd',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    gap: 5,
  },
  label: {
    fontSize: 11,
    color: '#6b7280',
    fontWeight: '500',
  },
  labelActive: {
    color: '#2563eb',
    fontWeight: '700',
  },
});

const subHeaderStyles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderBottomColor: '#dddddd',
    borderBottomWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 12,
    minHeight: 48,
  },
  back: {
    marginRight: 16,
  },
  backText: {
    color: '#2563eb',
    fontSize: 15,
    fontWeight: '500',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
});

const profileStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  content: {
    paddingBottom: 40,
  },

  headerSection: {
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingTop: 36,
    paddingBottom: 28,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    marginBottom: 24,
  },
  avatarContainer: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#e5e7eb',
    overflow: 'hidden',
    alignItems: 'center',
    marginBottom: 18,
    borderWidth: 3,
    borderColor: '#2563eb',
  },
  silhouetteHead: {
    position: 'absolute',
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#9ca3af',
    top: 20,
  },
  silhouetteBody: {
    position: 'absolute',
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#9ca3af',
    bottom: -32,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
    letterSpacing: 0.3,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  badge: {
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#bfdbfe',
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 20,
  },
  badgeText: {
    color: '#2563eb',
    fontSize: 13,
    fontWeight: '600',
  },

  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: '#6b7280',
    textTransform: 'uppercase',
    letterSpacing: 1,
    paddingHorizontal: 16,
    marginBottom: 6,
  },

  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    marginBottom: 24,
    overflow: 'hidden',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 15,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e5e7eb',
  },
  rowLast: {
    borderBottomWidth: 0,
  },
  rowLabel: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  rowValue: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '600',
    flexShrink: 1,
    textAlign: 'right',
    marginLeft: 12,
  },
});

const ikon = StyleSheet.create({
  line: { height: 2, width: '100%' },

  houseRoof: {
    width: 0,
    height: 0,
    borderLeftWidth: 11,
    borderRightWidth: 11,
    borderBottomWidth: 9,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  houseBody: { width: 15, height: 10 },

  star: { fontSize: 20, lineHeight: 22 },

  board: {
    width: 22,
    height: 18,
    borderWidth: 1.5,
    borderRadius: 2,
    padding: 3,
    gap: 3,
    justifyContent: 'center',
  },

  chatBubble: { width: 22, height: 14, borderRadius: 5 },
  chatTail: {
    width: 0,
    height: 0,
    borderTopWidth: 6,
    borderLeftWidth: 5,
    borderRightWidth: 5,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },

  newspaper: {
    width: 15,
    height: 20,
    borderWidth: 1.5,
    borderRadius: 2,
    padding: 3,
    gap: 2.5,
    justifyContent: 'flex-start',
  },
});
