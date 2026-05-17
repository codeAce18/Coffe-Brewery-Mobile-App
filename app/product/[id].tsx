import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Alert,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COFFEES } from '../../constants/data';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import { COLORS } from '../../constants/colors';
import StarRating from '../../components/StarRating';

const { width, height } = Dimensions.get('window');
const IMAGE_HEIGHT = height * 0.45;

export default function ProductDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = COFFEES.find((c) => c.id === id);

  const { addToCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();

  const [selectedSize, setSelectedSize] = useState(item?.prices[0].size ?? '');

  if (!item) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>Coffee not found</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backLink}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const selectedPrice =
    item.prices.find((p) => p.size === selectedSize)?.price ?? item.prices[0].price;
  const favorited = isFavorite(item.id);

  const handleAddToCart = () => {
    addToCart(item, selectedSize, selectedPrice);
    Alert.alert(
      'Added to Cart ✓',
      `${item.name} (${selectedSize}) has been added to your cart.`,
      [
        { text: 'Continue Shopping', style: 'cancel' },
        { text: 'View Cart', onPress: () => router.push('/(tabs)/cart') },
      ],
    );
  };

  return (
    <View style={styles.container}>
      {/* Hero image */}
      <View style={styles.heroWrapper}>
        <Image source={item.image} style={styles.heroImage} />

        {/* Overlay gradient effect */}
        <View style={styles.heroOverlay} />

        {/* Back button */}
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={22} color={COLORS.white} />
        </TouchableOpacity>

        {/* Favourite button */}
        <TouchableOpacity
          style={styles.favBtn}
          onPress={() => toggleFavorite(item)}
        >
          <Ionicons
            name={favorited ? 'heart' : 'heart-outline'}
            size={22}
            color={favorited ? COLORS.danger : COLORS.white}
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Title row */}
        <View style={styles.titleSection}>
          <View style={styles.titleLeft}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.sub}>
              {item.ingredients.join(' with ')}
            </Text>
          </View>

          {/* Tags */}
          <View style={styles.tagsCol}>
            {item.ingredients.slice(0, 2).map((tag) => (
              <View key={tag} style={styles.tag}>
                <Ionicons
                  name={tag === 'Coffee' ? 'cafe' : 'water'}
                  size={14}
                  color={COLORS.primary}
                />
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Rating + Roast */}
        <View style={styles.ratingRow}>
          <StarRating rating={item.ratings} reviewCount={item.reviewCount} size={14} />
          <View style={styles.roastBadge}>
            <Text style={styles.roastText}>{item.roast}</Text>
          </View>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Description */}
        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>{item.description}</Text>

        {/* Size */}
        <Text style={styles.sectionTitle}>Size</Text>
        <View style={styles.sizeRow}>
          {item.prices.map((p) => (
            <TouchableOpacity
              key={p.size}
              style={[
                styles.sizeBtn,
                selectedSize === p.size && styles.sizeBtnActive,
              ]}
              onPress={() => setSelectedSize(p.size)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.sizeBtnText,
                  selectedSize === p.size && styles.sizeBtnTextActive,
                ]}
              >
                {p.size}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Bottom bar */}
      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.priceLabel}>Price</Text>
          <Text style={styles.priceValue}>
            <Text style={styles.priceDollar}>$ </Text>
            {selectedPrice.toFixed(2)}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.addCartBtn}
          onPress={handleAddToCart}
          activeOpacity={0.85}
        >
          <Text style={styles.addCartText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  heroWrapper: {
    width,
    height: IMAGE_HEIGHT,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(12,15,20,0.25)',
  },
  backBtn: {
    position: 'absolute',
    top: 52,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(37,42,50,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  favBtn: {
    position: 'absolute',
    top: 52,
    right: 20,
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(37,42,50,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: { paddingHorizontal: 24, paddingTop: 20 },
  titleSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  titleLeft: { flex: 1, marginRight: 16 },
  name: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 24,
    color: COLORS.white,
    marginBottom: 4,
  },
  sub: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 13,
    color: COLORS.lightGray,
  },
  tagsCol: { gap: 8 },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.card,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
    minWidth: 72,
    justifyContent: 'center',
  },
  tagText: {
    fontFamily: 'Poppins_500Medium',
    fontSize: 11,
    color: COLORS.white,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  roastBadge: {
    backgroundColor: COLORS.card,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  roastText: {
    fontFamily: 'Poppins_500Medium',
    fontSize: 12,
    color: COLORS.lightGray,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.card,
    marginBottom: 20,
  },
  sectionTitle: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 16,
    color: COLORS.white,
    marginBottom: 10,
  },
  description: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 13,
    color: COLORS.lightGray,
    lineHeight: 22,
    marginBottom: 24,
  },
  sizeRow: {
    flexDirection: 'row',
    gap: 12,
  },
  sizeBtn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  sizeBtnActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  sizeBtnText: {
    fontFamily: 'Poppins_500Medium',
    fontSize: 13,
    color: COLORS.lightGray,
  },
  sizeBtnTextActive: {
    color: COLORS.primary,
    fontFamily: 'Poppins_600SemiBold',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingBottom: 36,
    paddingTop: 16,
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.card,
  },
  priceLabel: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 12,
    color: COLORS.lightGray,
  },
  priceValue: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 24,
    color: COLORS.white,
  },
  priceDollar: {
    color: COLORS.primary,
    fontSize: 16,
  },
  addCartBtn: {
    flex: 1,
    marginLeft: 32,
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addCartText: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 16,
    color: COLORS.white,
  },
  notFound: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  notFoundText: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 18,
    color: COLORS.white,
  },
  backLink: {
    fontFamily: 'Poppins_500Medium',
    fontSize: 14,
    color: COLORS.primary,
  },
});