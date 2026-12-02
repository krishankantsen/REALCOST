import 'react-native-gesture-handler';
import React, { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useStore } from '@/store';
import { useTheme } from '@/theme';
import { Loading, Screen, Txt, Button } from '@/ui';
const query = new QueryClient({ defaultOptions: { queries: { retry: 1, staleTime: 60000 } } });
export function ErrorBoundary({ error, retry }: {
    error: Error;
    retry: () => void;
}) { return <Screen><Txt size={24} weight="700">Something went wrong</Txt><Txt muted>{error.message}</Txt><Button label="Try again" onPress={retry}/></Screen>; }
export default function Layout() { const t = useTheme(); const [ready, setReady] = useState(useStore.persist.hasHydrated()); useEffect(() => { const un = useStore.persist.onFinishHydration(() => setReady(true)); if (useStore.persist.hasHydrated())
    setReady(true); const timer = setTimeout(() => setReady(true), 3000); return () => { un(); clearTimeout(timer); }; }, []); return <GestureHandlerRootView style={{ flex: 1, backgroundColor: t.background }}><QueryClientProvider client={query}><StatusBar style={t.dark ? 'light' : 'dark'}/>{ready ? <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: t.background }, animation: 'fade' }}/> : <Loading />}</QueryClientProvider></GestureHandlerRootView>; }
