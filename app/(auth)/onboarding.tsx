import { useState, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  Dimensions,
  TouchableOpacity,
  StyleSheet,
  Image,
  Animated,
} from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '../../context/AuthContext';
import { COLORS } from '../../constants/colors';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    title: 'Discover\nPremium Coffee',
    description:
      'Start your journey through the world\'s finest handpicked coffee selections, curated just for you.',
    // TODO: Replace with require('../assets/images/onboarding1.jpg')
    image: require('../../assets/images/OnboardingCoffee1.png'),
    accent: '#D17842',
  },
  {
    id: '2',
    title: 'Find Your\nPerfect Blend',
    description:
      'Explore artisan coffees and premium beans from Africa, South America, and Southeast Asia.',
    image: require('../../assets/images/OnboardingCofee2.jpg'),
    accent: '#D17842',
  },
  {
    id: '3',
    title: 'Order &\nEnjoy',
    description:
      'Place your order in seconds. Fast delivery, premium quality, unforgettable taste.',
    image: require('../../assets/images/OnboardingCoffe3.jpg'),
    accent: '#D17842',
  },
];

export default function Onboarding() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const scrollX = useRef(new Animated.Value(0)).current;
  const { setOnboardingComplete } = useAuth();

  const handleNext = async () => {
    if (currentIndex < SLIDES.length - 1) {
      const next = currentIndex + 1;
      flatListRef.current?.scrollToIndex({ index: next, animated: true });
      setCurrentIndex(next);
    } else {
      await setOnboardingComplete();
      router.replace('/(auth)/login');
    }
  };

  const handleSkip = async () => {
    await setOnboardingComplete();
    router.replace('/(auth)/login');
  };

  const renderSlide = ({ item }: { item: (typeof SLIDES)[0] }) => (
    <View style={{ width }}>
      {/* Full-height image */}
      <Image source={item.image} style={styles.slideImage} />

      {/* Gradient overlay */}
      <LinearGradient
        colors={['transparent', 'rgba(12,15,20,0.85)', COLORS.background]}
        style={styles.gradient}
        locations={[0.3, 0.65, 1]}
      />

      {/* Content */}
      <View style={styles.slideContent}>
        <Text style={styles.slideTitle}>{item.title}</Text>
        <Text style={styles.slideDescription}>{item.description}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Skip */}
      <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      {/* Slides */}
      <Animated.FlatList
        ref={flatListRef}
        data={SLIDES}
        renderItem={renderSlide}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEnabled={false}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], {
          useNativeDriver: false,
        })}
      />

      {/* Bottom controls */}
      <View style={styles.bottom}>
        {/* Dots */}
        <View style={styles.dots}>
          {SLIDES.map((_, i) => {
            const inputRange = [(i - 1) * width, i * width, (i + 1) * width];
            const dotWidth = scrollX.interpolate({
              inputRange,
              outputRange: [8, 24, 8],
              extrapolate: 'clamp',
            });
            const dotOpacity = scrollX.interpolate({
              inputRange,
              outputRange: [0.35, 1, 0.35],
              extrapolate: 'clamp',
            });
            return (
              <Animated.View
                key={i}
                style={[styles.dot, { width: dotWidth, opacity: dotOpacity }]}
              />
            );
          })}
        </View>

        {/* Next / Get Started */}
        <TouchableOpacity style={styles.nextButton} onPress={handleNext} activeOpacity={0.85}>
          <Text style={styles.nextButtonText}>
            {currentIndex === SLIDES.length - 1 ? 'Get Started' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  skipButton: {
    position: 'absolute',
    top: 56,
    right: 24,
    zIndex: 10,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: 'rgba(37,42,50,0.8)',
    borderRadius: 20,
  },
  skipText: {
    fontFamily: 'Poppins_500Medium',
    fontSize: 13,
    color: COLORS.lightGray,
  },
  slideImage: {
    width,
    height: height * 0.65,
    resizeMode: 'cover',
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: height * 0.85,
  },
  slideContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 28,
    paddingBottom: 20,
  },
  slideTitle: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 32,
    color: COLORS.white,
    lineHeight: 42,
    marginBottom: 12,
  },
  slideDescription: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 14,
    color: COLORS.lightGray,
    lineHeight: 22,
  },
  bottom: {
    paddingHorizontal: 28,
    paddingBottom: 48,
    gap: 24,
  },
  dots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
  },
  nextButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButtonText: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 16,
    color: COLORS.white,
    letterSpacing: 0.3,
  },
}); 