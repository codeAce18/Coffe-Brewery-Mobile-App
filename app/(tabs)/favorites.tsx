import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useFavorites } from '../../context/FavoritesContext';
import { useCart } from '../../context/CartContext';
import { COLORS } from '../../constants/colors';
import { Coffee } from '../../constants/types';
import StarRating from '../../components/StarRating';

export default function Favorites() {
  const { favorites, toggleFavorite } = useFavorites();
  const { addToCart } = useCart();

  if (favorites.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="heart-outline" size={72} color={COLORS.gray} />
        <Text style={styles.emptyTitle}>No favorites yet</Text>
        <Text style={styles.emptySubtitle}>
          Tap the heart icon on any coffee or beans to save it here
        </Text>
        <TouchableOpacity
          style={styles.browseBtn}
          onPress={() => router.push('/(tabs)/home')}
          activeOpacity={0.85}
        >
          <Text style={styles.browseBtnText}>Browse Coffee</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Favorites</Text>
        <View style={styles.avatarPlaceholder}>
          <Ionicons name="person" size={18} color={COLORS.lightGray} />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {favorites.map((item: Coffee) => (
          <TouchableOpacity
            key={item.id}
            style={styles.card}
            activeOpacity={0.92}
            onPress={() =>
              router.push({
                pathname: item.type === 'coffee' ? '/product/[id]' : '/beans/[id]',
                params: { id: item.id },
              })
            }
          >
            {/* Full-width image */}
            <View style={styles.imageWrapper}>
              <Image source={item.image} style={styles.image} />
              <TouchableOpacity
                style={styles.heartBtn}
                onPress={() => toggleFavorite(item)}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Ionicons name="heart" size={20} color={COLORS.danger} />
              </TouchableOpacity>
            </View>

            {/* Card bottom info */}
            <View style={styles.cardBottom}>
              <View style={styles.cardMeta}>
                <Text style={styles.cardName}>{item.name}</Text>
                <Text style={styles.cardSub}>
                  {item.ingredients?.join(' with ') ?? `From ${item.origin}`}
                </Text>

                {/* Tags */}
                <View style={styles.tagRow}>
                  {item.ingredients.slice(0, 2).map((tag) => (
                    <View key={tag} style={styles.tag}>
                      <Text style={styles.tagText}>{tag}</Text>
                    </View>
                  ))}
                  <View style={styles.tag}>
                    <Text style={styles.tagText}>{item.roast}</Text>
                  </View>
                </View>

                <StarRating rating={item.ratings} reviewCount={item.reviewCount} size={13} />
              </View>
            </View>

            {/* Description section */}
            <View style={styles.descSection}>
              <Text style={styles.descTitle}>Description</Text>
              <Text style={styles.descText} numberOfLines={3}>{item.description}</Text>
            </View>

            <TouchableOpacity
              style={styles.addCartBtn}
              onPress={() => addToCart(item, item.prices[0].size, item.prices[0].price)}
              activeOpacity={0.85}
            >
              <Text style={styles.addCartText}>Add to Cart</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
        <View style={{ height: 90 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 56,
    paddingBottom: 16,
  },
  headerTitle: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 22,
    color: COLORS.white,
  },
  avatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: { paddingHorizontal: 24, paddingTop: 8 },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 20,
  },
  imageWrapper: {
    width: '100%',
    height: 220,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  heartBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: COLORS.card,
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBottom: {
    padding: 16,
    paddingBottom: 8,
  },
  cardMeta: { gap: 6 },
  cardName: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 20,
    color: COLORS.white,
  },
  cardSub: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 12,
    color: COLORS.lightGray,
  },
  tagRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
    marginVertical: 4,
  },
  tag: {
    backgroundColor: COLORS.cardAlt,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  tagText: {
    fontFamily: 'Poppins_500Medium',
    fontSize: 11,
    color: COLORS.white,
  },
  descSection: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  descTitle: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 14,
    color: COLORS.white,
    marginBottom: 6,
  },
  descText: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 13,
    color: COLORS.lightGray,
    lineHeight: 20,
  },
  addCartBtn: {
    backgroundColor: COLORS.primary,
    margin: 16,
    marginTop: 8,
    borderRadius: 14,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addCartText: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 15,
    color: COLORS.white,
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    gap: 12,
  },
  emptyTitle: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 22,
    color: COLORS.white,
    marginTop: 16,
  },
  emptySubtitle: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 14,
    color: COLORS.lightGray,
    textAlign: 'center',
    lineHeight: 22,
  },
  browseBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingHorizontal: 32,
    paddingVertical: 14,
    marginTop: 8,
  },
  browseBtnText: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 15,
    color: COLORS.white,
  },
});