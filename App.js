import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text, View, Image } from 'react-native';
import CanvasBoard from './CanvasBoard';
import Chat from './Chat';
import News from './News';
import Rating from './Rating';

const Stack = createNativeStackNavigator();
const pages = ['Home', 'CanvasBoard', 'Rating', 'Chat', 'News'];

function TopNavigation({ navigation, activeRoute }) {
  return (
    <View style={navigationStyles.bar}>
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
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName='Home'
        screenOptions={{
          header: ({ navigation, route }) => (
            <TopNavigation navigation={navigation} activeRoute={route.name} />
          ),
        }}
      >

        <Stack.Screen name='Home' component={Home} />
        <Stack.Screen name='CanvasBoard' component={CanvasBoard} />
        <Stack.Screen name='Rating' component={Rating} />
        <Stack.Screen name='Chat' component={Chat} />
        <Stack.Screen name='News' component={News} />
      </Stack.Navigator>
    </NavigationContainer>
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
