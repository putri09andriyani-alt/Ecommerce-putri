import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';

export default function Layout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#4C763B',
        tabBarInactiveTintColor: '#B0CE88',
        tabBarStyle: {
          backgroundColor: '#E8F0D8',
          height: 60,
          paddingBottom: 5,
        },
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'home';

          if (route.name === 'home') iconName = 'home';
          else if (route.name === 'kategori') iconName = 'list';
          else if (route.name === 'detailproduk') iconName = 'information-circle';
          else if (route.name === 'keranjang') iconName = 'cart';
          else if (route.name === 'profil') iconName = 'person';

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tabs.Screen name="home" options={{ title: 'Home' }} />
      <Tabs.Screen name="kategori" options={{ title: 'Kategori' }} />
      <Tabs.Screen name="detailproduk" options={{ title: 'Detail Produk' }} />
      <Tabs.Screen name="keranjang" options={{ title: 'Keranjang' }} />
      <Tabs.Screen name="profil" options={{ title: 'Profil' }} />
      <Tabs.Screen name="index" options={{href: null}} />
      <Tabs.Screen name="explore" options={{href: null}} /> 
    </Tabs>
  );
}
