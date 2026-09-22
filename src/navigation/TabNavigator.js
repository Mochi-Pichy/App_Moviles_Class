import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import PantallaInicio from '../screens/PantallaInicio';
import PantallaCarrito from '../screens/PantallaCarrito';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: true,
        headerStyle: { backgroundColor: '#1A1A1A' },
        headerTitleStyle: { color: '#FFF' },
        headerTitleAlign: 'center',
        tabBarStyle: { 
          backgroundColor: '#1A1A1A', 
          borderTopColor: '#333', 
          height: 65 + (insets.bottom > 0 ? insets.bottom : 10),
          paddingBottom: insets.bottom > 0 ? insets.bottom : 12,
          paddingTop: 8,
        },
        tabBarActiveTintColor: '#A259FF',
        tabBarInactiveTintColor: '#888',
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Inicio') {
            iconName = focused ? 'storefront' : 'storefront-outline';
          } else if (route.name === 'Carrito') {
            iconName = focused ? 'cart' : 'cart-outline';
          }
          return <Ionicons name={iconName} size={24} color={color} />;
        },
      })}
    >
      <Tab.Screen 
        name="Inicio" 
        component={PantallaInicio} 
        options={{ title: 'Catálogo de Productos' }}
      />
      <Tab.Screen 
        name="Carrito" 
        component={PantallaCarrito} 
        options={{ title: 'Mi Carrito' }}
      />
    </Tab.Navigator>
  );
}