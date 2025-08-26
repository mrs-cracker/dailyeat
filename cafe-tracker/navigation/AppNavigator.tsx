import React from 'react';
import { NavigationContainer, DefaultTheme, Theme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { CafesStackParamList, RootTabParamList } from '../types';
import CafesListScreen from '../screens/CafesListScreen';
import CafeFormScreen from '../screens/CafeFormScreen';
import CafeDetailScreen from '../screens/CafeDetailScreen';
import DishFormScreen from '../screens/DishFormScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import { IconButton } from 'react-native-paper';

const Stack = createNativeStackNavigator<CafesStackParamList>();
const Tab = createBottomTabNavigator<RootTabParamList>();

const navTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: 'white',
  },
};

function CafesStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="CafesList" component={CafesListScreen} options={{ title: 'Кафе' }} />
      <Stack.Screen name="CafeDetail" component={CafeDetailScreen} options={{ title: 'Кафе' }} />
      <Stack.Screen name="CafeForm" component={CafeFormScreen} options={{ title: 'Кафе' }} />
      <Stack.Screen name="DishForm" component={DishFormScreen} options={{ title: 'Блюдо' }} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer theme={navTheme}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <IconButton icon={route.name === 'Cafes' ? 'coffee' : 'star'} size={size} iconColor={color} />
          ),
        })}
      >
        <Tab.Screen name="Cafes" component={CafesStackNavigator} options={{ title: 'Кафе' }} />
        <Tab.Screen name="Favorites" component={FavoritesScreen} options={{ title: 'Избранное' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}