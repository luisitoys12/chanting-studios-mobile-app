import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';

// Screens
import HomeScreen from './src/screens/HomeScreen';
import LiveScreen from './src/screens/LiveScreen';
import NewsScreen from './src/screens/NewsScreen';
import PodcastsScreen from './src/screens/PodcastsScreen';
import ProfileScreen from './src/screens/ProfileScreen';

// Components
import MiniPlayer from './src/components/MiniPlayer';
import { usePlayerStore } from './src/services/playerStore';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const COLORS = {
  bg: '#1C1B2E',
  surface: '#262538',
  surfaceElevated: '#2E2D42',
  accent: '#E89830',
  accentWarm: '#D48838',
  text: '#F2EDDE',
  muted: '#8A8998',
  border: '#38374C',
  danger: '#D14A3E',
  success: '#42B881',
};

const FONTS = {
  display: 'BricolageGrotesque_700Bold',
  body: 'Outfit_400Regular',
};

function TabBarIcon({ focused, name, size = 24 }) {
  const iconNames = {
    home: 'home',
    live: 'radio',
    news: 'newspaper',
    podcasts: 'podcast',
    profile: 'person',
  };
  
  return (
    <View style={{ padding: 4 }}>
      <StatusBar
        style="light"
        backgroundColor={COLORS.surface}
        translucent={true}
      />
    </View>
  );
}

function MainTabs() {
  const { currentStation, isPlaying } = usePlayerStore();
  const hasPlayer = !!currentStation;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: COLORS.accent,
        tabBarInactiveTintColor: COLORS.muted,
        tabBarStyle: {
          backgroundColor: COLORS.surface,
          borderTopWidth: 1,
          borderTopColor: COLORS.border,
          height: 64,
          paddingBottom: 0,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
          fontFamily: 'Outfit_600SemiBold',
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Inicio',
          tabBarIcon: ({ focused }) => (
            <View style={{ padding: 4 }}>
              <View style={{
                width: focused ? 24 : 22,
                height: focused ? 24 : 22,
                borderRadius: 12,
                backgroundColor: focused ? COLORS.accent : 'transparent',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
                <View style={{
                  width: 12,
                  height: 12,
                  backgroundColor: focused ? '#fff' : COLORS.muted,
                  borderRadius: 2,
                }} />
              </View>
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Live"
        component={LiveScreen}
        options={{
          tabBarLabel: 'En Vivo',
          tabBarIcon: ({ focused }) => (
            <View style={{ padding: 4 }}>
              <View style={{
                width: focused ? 24 : 22,
                height: focused ? 24 : 22,
                borderRadius: 12,
                backgroundColor: focused ? COLORS.accent : 'transparent',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
                <View style={{
                  width: 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: focused ? '#fff' : COLORS.muted,
                }} />
              </View>
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="News"
        component={NewsScreen}
        options={{
          tabBarLabel: 'Noticias',
          tabBarIcon: ({ focused }) => (
            <View style={{ padding: 4 }}>
              <View style={{
                width: focused ? 24 : 22,
                height: focused ? 24 : 22,
                borderRadius: 12,
                backgroundColor: focused ? COLORS.accent : 'transparent',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
                <View style={{
                  width: 14,
                  height: 14,
                  borderWidth: 2,
                  borderColor: focused ? '#fff' : COLORS.muted,
                  borderRadius: 2,
                }} />
              </View>
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Podcasts"
        component={PodcastsScreen}
        options={{
          tabBarLabel: 'Podcasts',
          tabBarIcon: ({ focused }) => (
            <View style={{ padding: 4 }}>
              <View style={{
                width: focused ? 24 : 22,
                height: focused ? 24 : 22,
                borderRadius: 12,
                backgroundColor: focused ? COLORS.accent : 'transparent',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
                <View style={{
                  width: 14,
                  height: 14,
                  borderWidth: 2,
                  borderColor: focused ? '#fff' : COLORS.muted,
                  borderRadius: 7,
                }} />
              </View>
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Perfil',
          tabBarIcon: ({ focused }) => (
            <View style={{ padding: 4 }}>
              <View style={{
                width: focused ? 24 : 22,
                height: focused ? 24 : 22,
                borderRadius: 12,
                backgroundColor: focused ? COLORS.accent : 'transparent',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
                <View style={{
                  width: 12,
                  height: 12,
                  borderWidth: 2,
                  borderColor: focused ? '#fff' : COLORS.muted,
                  borderRadius: 6,
                }} />
              </View>
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <NavigationContainer>
          <Stack.Navigator
            screenOptions={{
              headerShown: false,
              cardStyle: { backgroundColor: COLORS.bg },
            }}
          >
            <Stack.Screen name="Main" component={MainTabs} />
          </Stack.Navigator>
        </NavigationContainer>
        <MiniPlayer />
        <StatusBar style="light" backgroundColor={COLORS.surface} translucent />
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
});