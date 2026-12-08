import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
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
const pages = ['Home', 'CanvasBoard', 'Rating', 'Chat', 'News'];

function TopNavigation({ navigation, activeRoute }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[navigationStyles.bar, { paddingTop: insets.top }]}>
      <View style={logoStyles.container}>
        <Image
          source={require('./assets/campus-logo.jpg')}
          style={logoStyles.image}
          resizeMode='contain'
          accessibilityLabel='Campus logo'
        />
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={navigationStyles.pages}
        contentContainerStyle={navigationStyles.pageList}
      >
        {pages.map((page) => {
          const isActive = page === activeRoute;

          return (
            <Pressable
              key={page}
              accessibilityRole='button'
              accessibilityState={{ selected: isActive }}
              onPress={() => navigation.navigate(page)}
              style={[navigationStyles.page, isActive && navigationStyles.activePage]}
            >
              <Text style={[navigationStyles.pageLabel, isActive && navigationStyles.activePageLabel]}>
                {page}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

function BackHeader({ navigation, title }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[chatRoomHeaderStyles.bar, { paddingTop: insets.top }]}>
      <Pressable onPress={() => navigation.goBack()} style={chatRoomHeaderStyles.tilbage}>
        <Text style={chatRoomHeaderStyles.tilbageTekst}>← Tilbage</Text>
      </Pressable>
      <Text style={chatRoomHeaderStyles.titel}>{title}</Text>
    </View>
  );
}

function ChatRoomHeader({ navigation, route }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[chatRoomHeaderStyles.bar, { paddingTop: insets.top }]}>
      <Pressable onPress={() => navigation.goBack()} style={chatRoomHeaderStyles.tilbage}>
        <Text style={chatRoomHeaderStyles.tilbageTekst}>← Tilbage</Text>
      </Pressable>
      <Text style={chatRoomHeaderStyles.titel}>{route.params?.rumNavn}</Text>
    </View>
  );
}

function Home() {
  return (
    <View style={styles.page}>
      <Text style={styles.title}>Home</Text>
      <Text>Select a page from the navigation bar.</Text>
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
    <BoardsProvider>
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName='Home'
        screenOptions={{
          header: ({ navigation, route }) => (
            <TopNavigation navigation={navigation} activeRoute={route.name} />
          ),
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
            header: () => <ChatRoomHeader navigation={navigation} route={route} />,
          })}
        />
        <Stack.Screen name='News' component={News} />
        <Stack.Screen
          name='BoardDetail'
          component={BoardDetail}
          options={({ route, navigation }) => ({
            header: () => (
              <BackHeader navigation={navigation} title={route.params?.boardTitle ?? ''} />
            ),
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
    </BoardsProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 8,
  },
});

const logoStyles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
    marginRight: 8,
  },
  image: {
    width: 40,
    height: 40,
  },
});

const chatRoomHeaderStyles = StyleSheet.create({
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

const navigationStyles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderBottomColor: '#dddddd',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  pages: {
    flex: 1,
  },
  pageList: {
    flexGrow: 1,
    justifyContent: 'flex-end',
  },
  page: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    paddingHorizontal: 14,
  },
  activePage: {
    borderBottomColor: '#2563eb',
    borderBottomWidth: 2,
  },
  pageLabel: {
    color: '#555555',
    fontSize: 14,
  },
  activePageLabel: {
    color: '#2563eb',
    fontWeight: '600',
  },
});
