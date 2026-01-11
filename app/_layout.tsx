import { useFonts } from 'expo-font';
import { Slot, Stack } from 'expo-router';
import React from 'react';
import "./global.css";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const queryClient = new QueryClient();

const RootLayout = () => {
  const [fontsLoaded, error] = useFonts({
    'Chirp-Regular': require('../assets/fonts/Chirp-Regular.ttf'),
    'Chirp-Medium': require('../assets/fonts/Chirp-Medium.ttf'),
    'Chirp-Bold': require('../assets/fonts/Chirp-Bold.ttf'),
  });

  

  return (
    <GestureHandlerRootView>
      <QueryClientProvider client={queryClient}>
        <Stack screenOptions={{
          headerShown: false,
        }} />
      </QueryClientProvider >
    </GestureHandlerRootView>
  )
}

export default RootLayout