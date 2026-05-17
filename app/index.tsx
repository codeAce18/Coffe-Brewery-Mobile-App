import { useEffect, useRef } from 'react';
import { View, Text, Animated, Dimensions, StyleSheet, Image } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '../context/AuthContext';
import { COLORS } from '../constants/colors';

const { width } = Dimensions.get('window');

export default function Splash() {
  const { user, isLoading, isFirstLaunch } = useAuth();

  const logoX    = useRef(new Animated.Value(-width)).current;
  const titleX   = useRef(new Animated.Value(width)).current;
  const opacity  = useRef(new Animated.Value(0)).current;
  const tagline  = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Small delay so the native splash has finished hiding before we animate.
    // At 100 ms it is imperceptible to the user but avoids a frame flash.
    Animated.sequence([
      Animated.delay(100),
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }),
        Animated.spring(logoX,  { toValue: 0, tension: 50, friction: 8, useNativeDriver: true }),
        Animated.spring(titleX, { toValue: 0, tension: 50, friction: 8, useNativeDriver: true }),
      ]),
      Animated.delay(200),
      Animated.timing(tagline, { toValue: 1, duration: 500, useNativeDriver: true }),
    ]).start();
  }, []);

  // Navigate after animation settles
  useEffect(() => {
    if (isLoading) return;
    const t = setTimeout(navigate, 2800);
    return () => clearTimeout(t);
  }, [isLoading, user, isFirstLaunch]);

  const navigate = () => {
    if (!isFirstLaunch) {
      router.replace('/onboarding');
    } else if (user) {
      router.replace('/(tabs)/home');
    } else {
      router.replace('/(auth)/login');
    }
  };

  return (
    // Background matches #0C0F14 exactly — indistinguishable from native splash
    <View style={styles.container}>
      <View style={styles.glow} />

      <Animated.View style={[styles.row, { opacity }]}>
        {/* Logo slides in from the LEFT */}
        <Animated.View style={{ transform: [{ translateX: logoX }] }}>
          <Image
            source={require('../assets/images/splash-icon.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </Animated.View>

        <View style={styles.divider} />

        {/* App name slides in from the RIGHT */}
        <Animated.View style={{ transform: [{ translateX: titleX }] }}>
          <Text style={styles.appName}>BrewCraft</Text>
        </Animated.View>
      </Animated.View>

      {/* Tagline fades in after logo + name settle */}
      <Animated.Text style={[styles.tagline, { opacity: tagline }]}>
        P R E M I U M  C O F F E E
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background, // #0C0F14 — same as native splash bg
    alignItems: 'center',
    justifyContent: 'center',
  },
  glow: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: COLORS.primary,
    opacity: 0.07,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    // clip so logo/title don't flash at screen edges mid-animation
    overflow: 'hidden',
  },
  logo: {
    width: 72,
    height: 72,
  },
  divider: {
    width: 1.5,
    height: 48,
    backgroundColor: COLORS.gray,
    marginHorizontal: 16,
    opacity: 0.45,
  },
  appName: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 38,
    color: COLORS.white,
    letterSpacing: 1.5,
  },
  tagline: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 11,
    color: COLORS.primary,
    letterSpacing: 4,
    marginTop: 18,
  },
});