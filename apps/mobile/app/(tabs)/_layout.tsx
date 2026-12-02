import React from 'react';
import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { useTheme } from '@/theme';
export default function TabLayout() { const t = useTheme(); return <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: t.accent, tabBarInactiveTintColor: t.muted, tabBarStyle: { backgroundColor: t.surface, borderTopColor: t.border }, sceneStyle: { backgroundColor: t.background } }}>{([['discover', 'Discover', '⌕'], ['compare', 'Compare', '⇄'], ['gear', 'My Gear', '▣'], ['profile', 'Profile', '◎']] as const).map(([name, title, icon]) => <Tabs.Screen key={name} name={name} options={{ title, tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 23, fontWeight: '700' }}>{icon}</Text> }}/>)}</Tabs>; }
