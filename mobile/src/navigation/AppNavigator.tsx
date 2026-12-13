import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { MD3Colors } from '../theme/tokens';
import { HomeScreen } from '../screens/HomeScreen';
import { RoutesScreen } from '../screens/RoutesScreen';
import { RouteDetailScreen } from '../screens/RouteDetailScreen';
import { PlannerScreen } from '../screens/PlannerScreen';
import { LiveMapScreen } from '../screens/LiveMapScreen';
import { AlertsAndSettingsScreen } from '../screens/AlertsAndSettingsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const MainTabs: React.FC = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarActiveTintColor: MD3Colors.primary,
      tabBarInactiveTintColor: MD3Colors.textMuted,
      tabBarStyle: {
        backgroundColor: MD3Colors.surface,
        borderTopColor: MD3Colors.outlineVariant,
        height: 62,
        paddingBottom: 8,
        paddingTop: 6,
      },
      tabBarIcon: ({ color, size }) => {
        const iconMap: Record<string, keyof typeof Ionicons.glyphMap> = {
          Home: 'home',
          Routes: 'bus',
          Planner: 'navigate',
          Map: 'map',
          Alerts: 'notifications',
        };
        return <Ionicons name={iconMap[route.name] ?? 'ellipse'} size={size} color={color} />;
      },
    })}
  >
    <Tab.Screen name="Home" component={HomeScreen} />
    <Tab.Screen name="Routes" component={RoutesScreen} />
    <Tab.Screen name="Planner" component={PlannerScreen} />
    <Tab.Screen name="Map" component={LiveMapScreen} />
    <Tab.Screen name="Alerts" component={AlertsAndSettingsScreen} />
  </Tab.Navigator>
);

export const AppNavigator: React.FC = () => (
  <NavigationContainer>
    <Stack.Navigator>
      <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
      <Stack.Screen
        name="RouteDetail"
        component={RouteDetailScreen}
        options={{
          title: 'Route Details',
          headerTintColor: MD3Colors.textPrimary,
          headerStyle: { backgroundColor: MD3Colors.surface },
        }}
      />
    </Stack.Navigator>
  </NavigationContainer>
);
