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

const FANER = [
  { route: 'Home',        label: 'Hjem' },
  { route: 'CanvasBoard', label: 'Opslagstavle' },
  { route: 'Rating',      label: 'Bedømmelse' },
  { route: 'Chat',        label: 'Chat' },
  { route: 'News',        label: 'Nyheder' },
];

const MAIN_ROUTES = new Set(FANER.map(f => f.route));

function TopBar({ activeRoute }) {
  const insets = useSafeAreaInsets();

  if (!MAIN_ROUTES.has(activeRoute)) return null;

  return (
    <View style={[topBarStyles.bar, { paddingTop: insets.top }]}>
      <Image
        source={require('./assets/campus-logo.jpg')}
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
      {FANER.map(({ route, label }) => {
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
            <TabIkon route={route} color={c} />
            <Text style={[bottomNavStyles.label, isActive && bottomNavStyles.labelAktiv]}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function TabIkon({ route, color: c }) {
  switch (route) {
    case 'Home':
      return (
        <View style={{ alignItems: 'center' }}>
          <View style={[ikon.husTag, { borderBottomColor: c }]} />
          <View style={[ikon.husKrop, { backgroundColor: c }]} />
        </View>
      );
    case 'CanvasBoard':
      return (
        <View style={[ikon.tavle, { borderColor: c }]}>
          <View style={[ikon.linje, { backgroundColor: c }]} />
          <View style={[ikon.linje, { backgroundColor: c, width: '55%' }]} />
        </View>
      );
    case 'Rating':
      return <Text style={[ikon.stjerne, { color: c }]}>★</Text>;
    case 'Chat':
      return (
        <View style={{ alignItems: 'center' }}>
          <View style={[ikon.chatBobble, { backgroundColor: c }]} />
          <View style={[ikon.chatHale, { borderTopColor: c }]} />
        </View>
      );
    case 'News':
      return (
        <View style={[ikon.avis, { borderColor: c }]}>
          <View style={[ikon.linje, { backgroundColor: c }]} />
          <View style={[ikon.linje, { backgroundColor: c }]} />
          <View style={[ikon.linje, { backgroundColor: c }]} />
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
      <Pressable onPress={() => navigation.goBack()} style={subHeaderStyles.tilbage}>
        <Text style={subHeaderStyles.tilbageTekst}>← Tilbage</Text>
      </Pressable>
      <Text style={subHeaderStyles.titel}>{title}</Text>
    </View>
  );
}

function ChatRoomHeader({ navigation, route }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[subHeaderStyles.bar, { paddingTop: insets.top }]}>
      <Pressable onPress={() => navigation.goBack()} style={subHeaderStyles.tilbage}>
        <Text style={subHeaderStyles.tilbageTekst}>← Tilbage</Text>
      </Pressable>
      <Text style={subHeaderStyles.titel}>{route.params?.rumNavn}</Text>
    </View>
  );
}

function InfoRaekke({ label, vaerdi, sidst }) {
  return (
    <View style={[profileStyles.raekke, sidst && profileStyles.raekkeSidst]}>
      <Text style={profileStyles.raekkeLabel}>{label}</Text>
      <Text style={profileStyles.raekkeVaerdi}>{vaerdi}</Text>
    </View>
  );
}

function Home() {
  return (
    <ScrollView
      style={profileStyles.container}
      contentContainerStyle={profileStyles.indhold}
    >
      {/* Avatar + navn */}
      <View style={profileStyles.headerSektion}>
        <View style={profileStyles.avatarContainer}>
          <View style={profileStyles.silhouetteHoved} />
          <View style={profileStyles.silhouetteKrop} />
        </View>
        <Text style={profileStyles.navn}>Yacqub Dirir</Text>
        <View style={profileStyles.badgeRaekke}>
          <View style={profileStyles.badge}>
            <Text style={profileStyles.badgeTekst}>Datamatiker</Text>
          </View>
          <View style={profileStyles.badge}>
            <Text style={profileStyles.badgeTekst}>4. semester</Text>
          </View>
        </View>
      </View>

      {/* Kontakt */}
      <Text style={profileStyles.sektionTitel}>Kontaktoplysninger</Text>
      <View style={profileStyles.kort}>
        <InfoRaekke label="Email" vaerdi="Yadi0001@stud.ek.dk" />
        <InfoRaekke label="Telefon" vaerdi="20 80 79 93" sidst />
      </View>

      {/* Uddannelse */}
      <Text style={profileStyles.sektionTitel}>Uddannelse</Text>
      <View style={profileStyles.kort}>
        <InfoRaekke label="Institution" vaerdi="Erhvervsakademiet København" />
        <InfoRaekke label="Uddannelse" vaerdi="Datamatiker" />
        <InfoRaekke label="Semester" vaerdi="4. semester" sidst />
      </View>
    </ScrollView>
  );
}

function AppLayout({ activeRoute }) {
  return (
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
            header: () => <ChatRoomHeader navigation={navigation} route={route} />,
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
          <AppLayout activeRoute={activeRoute} />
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
  labelAktiv: {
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
  tilbage: {
    marginRight: 16,
  },
  tilbageTekst: {
    color: '#2563eb',
    fontSize: 15,
    fontWeight: '500',
  },
  titel: {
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
  indhold: {
    paddingBottom: 40,
  },

  /* Avatar + navn */
  headerSektion: {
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
  silhouetteHoved: {
    position: 'absolute',
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#9ca3af',
    top: 20,
  },
  silhouetteKrop: {
    position: 'absolute',
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#9ca3af',
    bottom: -32,
  },
  navn: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
    letterSpacing: 0.3,
  },
  badgeRaekke: {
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
  badgeTekst: {
    color: '#2563eb',
    fontSize: 13,
    fontWeight: '600',
  },

  /* Sektion labels */
  sektionTitel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#6b7280',
    textTransform: 'uppercase',
    letterSpacing: 1,
    paddingHorizontal: 16,
    marginBottom: 6,
  },

  /* Kort */
  kort: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    marginBottom: 24,
    overflow: 'hidden',
  },

  /* Info-rækker */
  raekke: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 15,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e5e7eb',
  },
  raekkeSidst: {
    borderBottomWidth: 0,
  },
  raekkeLabel: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  raekkeVaerdi: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '600',
    flexShrink: 1,
    textAlign: 'right',
    marginLeft: 12,
  },
});

const ikon = StyleSheet.create({
  /* Delt linje-shape (tavle + avis) */
  linje: { height: 2, width: '100%' },

  /* Hjem — hus */
  husTag: {
    width: 0,
    height: 0,
    borderLeftWidth: 11,
    borderRightWidth: 11,
    borderBottomWidth: 9,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  husKrop: { width: 15, height: 10 },

  /* Bedømmelse — stjerne */
  stjerne: { fontSize: 20, lineHeight: 22 },

  /* Opslagstavle — rektangel med linjer */
  tavle: {
    width: 22,
    height: 18,
    borderWidth: 1.5,
    borderRadius: 2,
    padding: 3,
    gap: 3,
    justifyContent: 'center',
  },

  /* Chat — snakkeboble */
  chatBobble: { width: 22, height: 14, borderRadius: 5 },
  chatHale: {
    width: 0,
    height: 0,
    borderTopWidth: 6,
    borderLeftWidth: 5,
    borderRightWidth: 5,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },

  /* Nyheder — dokument med linjer */
  avis: {
    width: 15,
    height: 20,
    borderWidth: 1.5,
    borderRadius: 2,
    padding: 3,
    gap: 2.5,
    justifyContent: 'flex-start',
  },
});
