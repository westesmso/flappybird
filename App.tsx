import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer, getFocusedRouteNameFromRoute } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import CampoMinadoTela from './src/CampoMinado/CampoMinadoTela';
import FlappyBirdNavigator from './src/FlappyBird/FlappyBirdNavigator';

const Tab = createBottomTabNavigator();

function getTabBarStyle(route: any) {
  const routeName = getFocusedRouteNameFromRoute(route) ?? 'BoasVindas';
  if (routeName === 'Jogo') {
    return { display: 'none' as const };
  }
  return {};
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#F5A623',
          tabBarInactiveTintColor: '#888',
          tabBarStyle: { backgroundColor: '#1a1a2e' },
          tabBarLabelStyle: { fontWeight: 'bold', fontSize: 12 },
        }}
      >
        <Tab.Screen
          name="CampoMinado"
          component={CampoMinadoTela}
          options={{
            title: 'Campo Minado',
            tabBarIcon: () => <Text style={{ fontSize: 20 }}>💣</Text>,
          }}
        />
        <Tab.Screen
          name="FlappyBird"
          component={FlappyBirdNavigator}
          options={({ route }) => ({
            title: 'Flappy Bird',
            tabBarIcon: () => <Text style={{ fontSize: 20 }}>🐦</Text>,
            tabBarStyle: getTabBarStyle(route)
              ? { ...getTabBarStyle(route), backgroundColor: '#1a1a2e' }
              : { backgroundColor: '#1a1a2e' },
          })}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
