import { useEffect } from 'react';
import { Stack } from 'expo-router';
import {
  useFonts,
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
} from '@expo-google-fonts/poppins';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from '../context/AuthContext';
import { CartProvider } from '../context/CartContext';
import { FavoritesProvider } from '../context/FavoritesContext';
import './globals.css';

// Hold the native splash (solid #0C0F14 bg, no image) while fonts load.
// The moment fonts are ready we hide it — our animated index.tsx takes over
// on the exact same dark background, so there is zero visible transition.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      // Hide native splash as soon as fonts are ready.
      // index.tsx is rendered simultaneously, so the user sees
      // the animated splash begin right as the native one fades out.
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) return null;

  return (
    <AuthProvider>
      <CartProvider>
        <FavoritesProvider>
          <StatusBar style="light" backgroundColor="#0C0F14" />
          <Stack screenOptions={{ headerShown: false, animation: 'none' }} />
        </FavoritesProvider>
      </CartProvider>
    </AuthProvider>
  );
}